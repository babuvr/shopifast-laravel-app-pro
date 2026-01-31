<?php

namespace App\Services;

use App\Dto\ShopSettings;
use App\Models\Shop;
use Exception;
use Illuminate\Support\Facades\Log;

class SettingsService
{
    /**
     * Update shop settings
     *
     * @throws Exception
     */
    public function updateSettings(string $shopDomain, array $settings): array
    {
        try {
            $shop = $this->getShopByDomain($shopDomain);

            // Create new settings instance merging existing with new values
            $currentSettings = $shop->settings;
            $newSettings = new ShopSettings(
                general_settings: array_merge(
                    $currentSettings->general_settings ?? [],
                    $settings['general_settings'] ?? []
                ),
                user_info: array_merge(
                    $currentSettings->user_info ?? [],
                    $settings['user_info'] ?? []
                )
            );

            $shop->settings = $newSettings;
            $shop->save();

            return [
                'success' => true,
                'data' => $shop->fresh()->settings,
            ];
        } catch (Exception $e) {
            Log::error('Failed to update settings', [
                'shop' => $shopDomain,
                'error' => $e->getMessage(),
            ]);

            return [
                'success' => false,
                'error' => 'Failed to update settings',
                'message' => $e->getMessage(),
            ];
        }
    }

    /**
     * Get shop settings
     *
     * @param  string|null  $key  Specific setting key to retrieve
     */
    public function getSettings(string $shopDomain, ?string $key = null): array
    {
        try {
            $shop = $this->getShopByDomain($shopDomain);

            if ($key) {
                return [
                    'success' => true,
                    'data' => $shop->getSetting($key),
                ];
            }

            return [
                'success' => true,
                'data' => $shop->settings,
            ];
        } catch (Exception $e) {
            Log::error('Failed to get settings', [
                'shop' => $shopDomain,
                'error' => $e->getMessage(),
            ]);

            return [
                'success' => false,
                'data' => [],
                'error' => 'Failed to retrieve settings',
            ];
        }
    }

    /**
     * Get specific setting value
     *
     * @param  mixed  $default
     */
    public function getSetting(string $shopDomain, string $key, $default = null): array
    {
        try {
            $shop = $this->getShopByDomain($shopDomain);

            return [
                'success' => true,
                'data' => $shop->getSetting($key, $default),
            ];
        } catch (Exception $e) {
            Log::error('Failed to get setting', [
                'shop' => $shopDomain,
                'key' => $key,
                'error' => $e->getMessage(),
            ]);

            return [
                'success' => false,
                'data' => $default,
                'error' => 'Failed to retrieve setting',
            ];
        }
    }

    /**
     * Get shop by domain
     */
    private function getShopByDomain(string $domain): Shop
    {
        return Shop::where('domain', $domain)->firstOrFail();
    }
}
