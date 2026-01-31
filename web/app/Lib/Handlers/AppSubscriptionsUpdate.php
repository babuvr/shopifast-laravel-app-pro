<?php

declare(strict_types=1);

namespace App\Lib\Handlers;

use App\Dto\UserActivityData;
use App\Enums\ActivityType;
use App\Events\UserActivityLogged;
use App\GraphQL\Queries\SubscriptionQueries;
use App\Models\CouponUsage;
use App\Models\Plan;
use App\Models\Session;
use App\Models\Shop;
use App\Models\Subscription;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Shopify\Clients\Graphql;
use Shopify\Webhooks\Handler;

class AppSubscriptionsUpdate implements Handler
{
    public function handle(string $topic, string $shop, array $body): void
    {
        try {
            $appSubscription = $body['app_subscription'];

            // Extract subscription ID from GraphQL API ID
            $shopifySubscriptionId = (int) Str::after(
                Str::after($appSubscription['admin_graphql_api_id'], 'AppSubscription/'),
                '/'
            );

            // Find the shop
            $shop = Shop::where('domain', $shop)->firstOrFail();

            // If subscription is cancelled, handle it separately
            if ($appSubscription['status'] === 'CANCELLED') {
                $this->handleCancelledSubscription($shopifySubscriptionId, $shop);

                return;
            }

            // Get subscription details from Shopify GraphQL API
            $subscriptionDetails = $this->getSubscriptionDetailsFromApi($shop);
            if (! $subscriptionDetails) {
                throw new \Exception('Failed to get subscription details from API');
            }

            // Map the API response to our expected format
            $details = [
                'interval' => $subscriptionDetails['lineItems'][0]['plan']['pricingDetails']['interval'],
                'start_date' => Carbon::parse($subscriptionDetails['createdAt']),
                'end_date' => Carbon::parse($subscriptionDetails['currentPeriodEnd']),
                'capped_amount' => $subscriptionDetails['lineItems'][0]['plan']['pricingDetails']['price']['amount'],
            ];

            // Update subscription
            $this->updateSubscription($shop, $appSubscription, $details, $shopifySubscriptionId);

            // Update coupon usage if charge ID exists
            $this->updateCouponUsage($shopifySubscriptionId, $shop, $subscriptionDetails);

            Log::info('Successfully updated subscription for shop', [
                'shop' => $shop->domain,
                'status' => $appSubscription['status'],
                'subscription_id' => $shopifySubscriptionId,
            ]);
        } catch (\Exception $e) {
            Log::error('Failed to process subscription webhook', [
                'error' => $e->getMessage(),
                'shop' => $shop,
                'trace' => $e->getTraceAsString(),
            ]);
            throw $e;
        }
    }

    private function getSubscriptionDetailsFromApi(Shop $shop): ?array
    {
        try {
            $session = Session::where('shop', $shop->domain)->first();
            $client = new Graphql($session->shop, $session->access_token);
            $response = $client->query(SubscriptionQueries::FETCH_ACTIVE_SUBSCRIPTION);
            $responseBody = $response->getDecodedBody();

            $subscriptions = $responseBody['data']['appInstallation']['activeSubscriptions'] ?? [];
            if (empty($subscriptions)) {
                return null;
            }

            return $subscriptions[0];
        } catch (\Exception $e) {
            Log::error('Error fetching subscription details from API', [
                'error' => $e->getMessage(),
                'shop' => $shop->domain,
                'trace' => $e->getTraceAsString(),
            ]);

            return null;
        }
    }

    private function handleCancelledSubscription(int $subscriptionId, Shop $shop): void
    {
        try {
            $subscription = Subscription::where('shopify_subscription_id', $subscriptionId)
                ->with(['shop', 'plan'])
                ->first();

            if ($subscription) {
                // Find free plan
                $freePlan = Plan::where('is_free', true)->first();

                // Update subscription
                $subscription->update([
                    'status' => 'CANCELLED',
                    'interval' => 'EVERY_30_DAYS',
                    'plan_id' => $freePlan->id,
                    'end_date' => Carbon::now(),
                ]);

                // Log activity
                $this->logActivity(
                    $shop,
                    ActivityType::CANCEL,
                    'Subscription Cancelled',
                    "Cancelled plan {$subscription->plan->name}"
                );
            }
        } catch (\Exception $e) {
            Log::error('Error handling cancelled subscription', [
                'error' => $e->getMessage(),
                'subscription_id' => $subscriptionId,
                'trace' => $e->getTraceAsString(),
            ]);
            throw $e;
        }
    }

    private function updateSubscription(
        Shop $shop,
        array $appSubscription,
        array $details,
        int $shopifySubscriptionId
    ): void {
        try {
            // Find plan by name
            $planName = $appSubscription['name'];
            $plan = Plan::where('name', $planName)->firstOrFail();

            // Get existing subscription
            $existingSubscription = $shop->subscription;

            // Update or create subscription
            $subscription = Subscription::updateOrCreate(
                ['shop_id' => $shop->id],
                [
                    'plan_id' => $plan->id,
                    'status' => $appSubscription['status'],
                    'start_date' => $details['start_date'],
                    'end_date' => $details['end_date'],
                    'capped_amount' => $details['capped_amount'],
                    'interval' => $details['interval'],
                    'shopify_subscription_id' => $shopifySubscriptionId,
                ]
            );

            // Handle status changes and log activities
            switch ($appSubscription['status']) {
                case 'ACTIVE':
                    $subscription->end_date = null;

                    if (! $existingSubscription) {
                        $this->logActivity(
                            $shop,
                            ActivityType::SUBSCRIPTION_CREATE,
                            "Started {$planName} Plan ({$details['interval']})",
                            "New {$planName} subscription for {$shop->domain}. Amount: {$details['capped_amount']}"
                        );
                    } elseif ($existingSubscription->plan_id !== $plan->id) {
                        $activityType = ($plan->monthly_price > $existingSubscription->plan->monthly_price)
                            ? ActivityType::UPGRADE
                            : ActivityType::DOWNGRADE;

                        $changeType = $activityType === ActivityType::UPGRADE ? 'Upgraded to' : 'Switched to';

                        $this->logActivity(
                            $shop,
                            $activityType,
                            "{$changeType} {$planName} Plan",
                            "Changed from {$existingSubscription->plan->name} to {$planName}"
                        );
                    }
                    break;

                case 'CANCELLED':
                    $subscription->end_date = Carbon::parse($appSubscription['updated_at']);
                    $this->logActivity(
                        $shop,
                        ActivityType::CANCEL,
                        "Cancelled {$planName} Plan",
                        "Cancelled on {$appSubscription['updated_at']}"
                    );
                    break;

                case 'EXPIRED':
                    $subscription->end_date = Carbon::parse($appSubscription['updated_at']);
                    $this->logActivity(
                        $shop,
                        ActivityType::SUBSCRIPTION_UPDATE,
                        "{$planName} Plan Expired",
                        "Expired on {$appSubscription['updated_at']}"
                    );
                    break;

                case 'FROZEN':
                    $this->logActivity(
                        $shop,
                        ActivityType::SUBSCRIPTION_PAUSE,
                        "{$planName} Plan Paused",
                        "Paused on {$appSubscription['updated_at']}"
                    );
                    break;

                case 'PENDING':
                    $this->logActivity(
                        $shop,
                        ActivityType::SUBSCRIPTION_CREATE,
                        "Starting {$planName} Plan ({$details['interval']})",
                        "Amount: {$details['capped_amount']}"
                    );
                    break;

                default:
                    Log::warning('Unhandled subscription status', [
                        'status' => $appSubscription['status'],
                        'shop' => $shop->domain,
                    ]);
                    break;
            }
        } catch (\Exception $e) {
            Log::error('Error updating subscription', [
                'error' => $e->getMessage(),
                'shop' => $shop->domain,
                'trace' => $e->getTraceAsString(),
            ]);
            throw $e;
        }
    }

    private function updateCouponUsage(int $subscriptionId, Shop $shop, array $subscriptionDetails): void
    {
        try {
            $discount = $subscriptionDetails['lineItems'][0]['plan']['pricingDetails']['discount'] ?? null;

            if (! $discount) {
                return;
            }

            // Find coupon usage that hasn't been marked as used
            $couponUsage = CouponUsage::where('shopify_charge_id', $subscriptionId)
                ->whereNull('used_at')
                ->first();

            if ($couponUsage) {
                $couponUsage->update([
                    'used_at' => Carbon::now(),
                ]);

                Log::info('Successfully updated coupon usage', [
                    'charge_id' => $subscriptionId,
                    'shop' => $shop->domain,
                    'updated_at' => Carbon::now()->toDateTimeString(),
                ]);
            } else {
                Log::warning('Coupon usage not found or already used', [
                    'charge_id' => $subscriptionId,
                    'shop' => $shop->domain,
                ]);
            }
        } catch (\Exception $e) {
            Log::error('Failed to update coupon usage', [
                'charge_id' => $subscriptionId,
                'shop' => $shop->domain,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
            throw $e;
        }
    }

    private function logActivity(
        Shop $shop,
        ActivityType $type,
        string $title,
        string $details,
    ): void {
        event(new UserActivityLogged(
            new UserActivityData(
                activityType: $type,
                title: $title,
                details: $details,
                userId: $shop->user_id,
                shop: $shop->domain,
            )
        ));
    }
}
