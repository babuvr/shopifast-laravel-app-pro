<?php

namespace App\Services;

use App\Dto\SubscriptionDto;
use App\Enums\CouponType;
use App\Graphql\Mutations\SubscriptionMutations;
use App\Models\Coupon;
use App\Models\Plan;
use App\Models\Shop;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Shopify\Clients\Graphql;

class BillingService
{
    private function getShopifyClient($session): Graphql
    {
        return new Graphql($session->getShop(), $session->getAccessToken());
    }

    private function findPlan(int $planId): Plan
    {
        $plan = Plan::find($planId);
        if (! $plan) {
            throw new \Exception('Plan not found');
        }

        return $plan;
    }

    private function findCoupon(?string $couponCode): ?Coupon
    {
        if (! $couponCode) {
            return null;
        }

        return Coupon::where('code', $couponCode)->first();
    }

    private function createLineItemDiscount(?Coupon $coupon): ?array
    {
        if (! $coupon) {
            return null;
        }

        return [
            'durationLimitInIntervals' => $coupon->duration_limit ?? 1,
            'value' => $coupon->type === CouponType::FIXED
                ? ['amount' => $coupon->discount_amount]
                : ['percentage' => $coupon->percentage],
        ];
    }

    private function trackCouponUsage(int $couponId, string $shopDomain, string $chargeId): void
    {
        try {
            $shop = Shop::where('domain', $shopDomain)->firstOrFail();

            DB::transaction(function () use ($couponId, $shop, $shopDomain, $chargeId) {
                $existingUsage = DB::table('coupon_usages')
                    ->where('coupon_id', $couponId)
                    ->where('shop', $shopDomain)
                    ->first();

                if ($existingUsage) {
                    DB::table('coupon_usages')
                        ->where('id', $existingUsage->id)
                        ->update(['shopify_charge_id' => $chargeId]);
                } else {
                    DB::table('coupon_usages')->insert([
                        'coupon_id' => $couponId,
                        'shop' => $shopDomain,
                        'user_id' => $shop->user_id,
                        'shopify_charge_id' => $chargeId,
                    ]);
                }
            });
        } catch (\Exception $e) {
            Log::error('Failed to track coupon usage:', ['error' => $e->getMessage()]);
            throw new \Exception('Failed to track coupon usage');
        }
    }

    public function upgrade(int $planId, bool $isAnnual, ?string $couponCode, $session): SubscriptionDto
    {
        try {
            $selectedPlan = $this->findPlan($planId);
            $client = $this->getShopifyClient($session);

            $recurringAmount = $isAnnual
                ? $selectedPlan->monthly_price * 12 * (1 - $selectedPlan->annual_discount / 100)
                : $selectedPlan->monthly_price;

            $lineItems = [];

            // Add usage pricing if applicable
            if ($selectedPlan->usage_terms && $selectedPlan->usage_capped_amount) {
                $lineItems[] = [
                    'plan' => [
                        'appUsagePricingDetails' => [
                            'terms' => $selectedPlan->usage_terms,
                            'cappedAmount' => [
                                'amount' => $selectedPlan->usage_capped_amount,
                                'currencyCode' => $selectedPlan->currency_code ?? 'USD',
                            ],
                        ],
                    ],
                ];
            }

            // Add recurring pricing with discount if applicable
            $recurringPricing = [
                'price' => [
                    'amount' => $recurringAmount,
                    'currencyCode' => $selectedPlan->currency_code ?? 'USD',
                ],
                'interval' => $isAnnual ? 'ANNUAL' : 'EVERY_30_DAYS',
            ];

            $coupon = ! (empty($couponCode)) ? $this->findCoupon($couponCode) : null;
            if ($coupon) {
                $discount = $this->createLineItemDiscount($coupon);
                if ($discount) {
                    $recurringPricing['discount'] = $discount;
                }
            }

            $lineItems[] = [
                'plan' => [
                    'appRecurringPricingDetails' => $recurringPricing,
                ],
            ];

            $response = $client->query([
                'query' => SubscriptionMutations::APP_SUBSCRIPTION_CREATE,
                'variables' => [
                    'name' => $selectedPlan->name,
                    'returnUrl' => 'https://'.$session->getShop().'/admin/apps/'.config('shopify.api_key'),
                    'test' => config('app.env') !== 'production',
                    'trialDays' => 0,
                    'lineItems' => $lineItems,
                ],
            ]);

            $result = $this->processSubscriptionResponse($response);

            if ($coupon) {
                $this->trackCouponUsage(
                    $coupon->id,
                    $session->getShop(),
                    str_replace('gid://shopify/AppSubscription/', '', $result->getSubscriptionId())
                );
            }

            return $result;
        } catch (\Exception $e) {
            Log::error('Failed to upgrade subscription:', ['error' => $e->getMessage()]);
            throw new \Exception('Failed to upgrade subscription');
        }
    }

    public function cancel($session): ?SubscriptionDto
    {
        try {
            $client = $this->getShopifyClient($session);
            $shop = Shop::where('domain', $session->getShop())->firstOrFail();
            $subscription = $shop->subscription()->firstOrFail();

            if (! $subscription || $subscription->status !== 'ACTIVE') {
                return null;
            }

            $response = $client->query([
                'query' => SubscriptionMutations::APP_SUBSCRIPTION_CANCEL,
                'variables' => [
                    'id' => 'gid://shopify/AppSubscription/'.$subscription->shopify_subscription_id,
                ],
            ]);

            return $this->processCancellationResponse($response);
        } catch (\Exception $e) {
            Log::error('Failed to cancel subscription:', ['error' => $e->getMessage()]);
            throw new \Exception('Failed to cancel subscription');
        }
    }

    public function getActivePlanInfo($session): ?array
    {
        $shop = Shop::where('domain', $session->getShop())->firstOrFail();
        $subscription = $shop->subscription()->firstOrFail();
        $plan = $subscription->plan()->firstOrFail();

        $price = $subscription->interval === 'ANNUAL'
            ? $plan->monthly_price * 12 * (1 - $plan->annual_discount / 100)
            : $plan->monthly_price;

        return [

            'name' => $plan->name,
            'planId' => $subscription->plan_id,
            'status' => $subscription->status,
            'interval' => $subscription->interval,
            'price' => '$'.$price,
            'isPaid' => ! $plan->is_free,
        ];
    }

    private function processSubscriptionResponse($response): SubscriptionDto
    {
        $responseBody = $response->getDecodedBody();
        $this->validateSubscriptionResponse($responseBody);

        return new SubscriptionDto(
            $responseBody['data']['appSubscriptionCreate']['confirmationUrl'] ?? null,
            $responseBody['data']['appSubscriptionCreate']['appSubscription']['id'] ?? null
        );
    }

    private function processCancellationResponse($response): SubscriptionDto
    {
        $responseBody = $response->getDecodedBody();
        $this->validateCancellationResponse($responseBody);

        return new SubscriptionDto(
            null,
            $responseBody['data']['appSubscriptionCancel']['appSubscription']['id'] ?? null,
            $responseBody['data']['appSubscriptionCancel']['appSubscription']['status'] ?? null
        );
    }

    private function validateSubscriptionResponse(array $responseBody): void
    {
        if (isset($responseBody['errors'])) {
            Log::error('Subscription Upgrade Error', ['errors' => $responseBody['errors']]);
            throw new \Exception('Failed to create subscription');
        }

        if (! empty($responseBody['data']['appSubscriptionCreate']['userErrors'])) {
            Log::error('Subscription User Errors', [
                'userErrors' => $responseBody['data']['appSubscriptionCreate']['userErrors'],
            ]);
            throw new \Exception('Failed to create subscription', 400);
        }
    }

    private function validateCancellationResponse(array $responseBody): void
    {
        if (isset($responseBody['errors'])) {
            Log::error('Subscription Cancellation Error', ['errors' => $responseBody['errors']]);
            throw new \Exception('Failed to cancel subscription');
        }

        if (! empty($responseBody['data']['appSubscriptionCancel']['userErrors'])) {
            Log::error('Subscription Cancellation User Errors', [
                'userErrors' => $responseBody['data']['appSubscriptionCancel']['userErrors'],
            ]);
            throw new \Exception('Failed to cancel subscription', 400);
        }
    }
}
