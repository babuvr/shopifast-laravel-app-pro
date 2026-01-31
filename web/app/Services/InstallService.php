<?php

namespace App\Services;

use App\Dto\ShopSettings;
use App\Graphql\Queries\ShopQueries;
use App\Models\Plan;
use App\Models\Shop;
use App\Models\Subscription;
use App\Models\User;
use Exception;
use Illuminate\Support\Facades\Log;
use Shopify\Clients\Graphql;

class InstallService
{
    private EmailService $emailService;

    public function __construct(EmailService $emailService)
    {
        $this->emailService = $emailService;
    }

    /**
     * Start the shop installation process
     *
     * @param  mixed  $session  Shopify session object
     */
    public function start($session): void
    {
        $shopDomain = $session->getShop();
        Log::info('Starting shop setup process', ['shop' => $shopDomain]);

        try {
            $shopData = $this->fetchShopData($session);
            if (! $shopData) {
                Log::warning('Shop data not found, aborting setup process', ['shop' => $shopDomain]);

                return;
            }

            $user = $this->findOrCreateUser($shopData);
            if (! $user) {
                Log::info('User not created');

                return;
            }

            $shop = $this->updateOrCreateShop($shopData, $user->id);
            $this->handleShopSubscription($user->id, $shop->id);

            Log::info('Shop setup process completed', [
                'shop' => $shopDomain,
                'shopId' => $shop->id,
            ]);
        } catch (Exception $error) {
            $this->handleSetupError($error, $shopDomain);
        }
    }

    /**
     * Fetch shop data from Shopify API
     *
     * @param  mixed  $session  Shopify session object
     */
    private function fetchShopData($session): ?array
    {
        try {
            $client = new Graphql($session->getShop(), $session->getAccessToken());
            $response = $client->query(ShopQueries::FETCH_SHOP_DETAILS);
            $responseBody = $response->getDecodedBody();

            return $responseBody['data']['shop'] ?? null;
        } catch (Exception $e) {
            Log::error('Failed to fetch shop details', ['error' => $e->getMessage()]);

            return null;
        }
    }

    /**
     * Find or create a user based on shop data
     */
    private function findOrCreateUser(array $shopData): ?User
    {
        try {
            $user = User::firstOrNew(['email' => $shopData['email']]);

            if (! $user->exists) {
                $user->fill(['name' => $shopData['name']])->save();
                Log::info('New user created', ['userId' => $user->id]);
                $this->sendWelcomeEmail($user);
            }

            return $user;
        } catch (Exception $e) {
            Log::error('Error creating user', ['error' => $e->getMessage()]);

            return null;
        }
    }

    /**
     * Send welcome email to new user
     */
    private function sendWelcomeEmail(User $user): void
    {
        try {
            $this->emailService->sendWelcomeEmail($user->name, $user->email);
        } catch (Exception $error) {
            Log::error('Failed to send welcome email', [
                'error' => $error->getMessage(),
                'userId' => $user->id,
            ]);
        }
    }

    /**
     * Handle shop subscription creation
     */
    private function handleShopSubscription(int $userId, int $shopId): ?Subscription
    {
        $freePlan = Plan::where('is_free', true)->first();

        if (! $freePlan) {
            Log::warning('Free plan not found');

            return null;
        }

        try {
            return Subscription::create([
                'user_id' => $userId,
                'plan_id' => $freePlan->id,
                'shop_id' => $shopId,
                'start_date' => now(),
                'end_date' => $this->calculateTrialEndDate($freePlan->trial_days),
                'status' => 'active',
            ]);
        } catch (Exception $error) {
            Log::error('Error creating free subscription', [
                'error' => $error->getMessage(),
                'userId' => $userId,
                'shopId' => $shopId,
            ]);
            throw $error;
        }
    }

    /**
     * Calculate trial end date
     *
     * @return \Carbon\Carbon|null
     */
    private function calculateTrialEndDate(?int $trialDays)
    {
        return $trialDays ? now()->addDays($trialDays) : null;
    }

    /**
     * Update or create shop
     *
     * @throws Exception
     */
    public function updateOrCreateShop(array $shopData, int $userId): Shop
    {
        try {
            return Shop::updateOrCreate(
                ['domain' => $shopData['myshopifyDomain']],
                $this->prepareShopData($shopData, $userId)
            );
        } catch (Exception $e) {
            Log::error('Shop update failed', ['error' => $e->getMessage()]);
            throw $e;
        }
    }

    /**
     * Prepare shop data for storage
     */
    private function prepareShopData(array $shopData, int $userId): array
    {
        return [
            'contact_email' => $shopData['email'] ?? null,
            'email' => $shopData['email'] ?? null,
            'name' => $shopData['name'] ?? null,
            'plan' => $shopData['plan']['displayName'] ?? null,
            'primary_domain' => $shopData['primaryDomain']['host'] ?? $shopData['myshopifyDomain'],
            'description' => $shopData['billingAddress']['name'] ?? null,
            'user_id' => $userId,
            'settings' => $this->createShopSettings($shopData),  // remove json_encode()

        ];
    }

    /**
     * Create shop settings
     */
    private function createShopSettings(array $shopData): ShopSettings
    {
        return new ShopSettings(
            general_settings: [
                'language' => 'en',
                'timezone' => $shopData['ianaTimezone'],
            ],
            user_info: [
                'display_name' => $shopData['name'],
                'email' => $shopData['email'],
                'website' => $shopData['myshopifyDomain'],
            ]
        );
    }

    /**
     * Handle setup errors
     */
    private function handleSetupError(Exception $error, string $shopDomain): void
    {
        Log::error('Error during shop setup:', [
            'error' => $error->getMessage(),
            'shop' => $shopDomain,
        ]);
    }
}
