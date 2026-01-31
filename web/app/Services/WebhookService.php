<?php

namespace App\Services;

use Illuminate\Support\Facades\Log;
use Shopify\Webhooks\Registry;
use Shopify\Webhooks\Topics;

class WebhookService
{
    /**
     * Register Shopify webhooks
     */
    public function registerWebhooks(string $shop, string $accessToken): void
    {
        $webhooks = [
            Topics::APP_UNINSTALLED => '/api/webhooks',
            Topics::APP_SUBSCRIPTIONS_UPDATE => '/api/webhooks',
        ];

        foreach ($webhooks as $topic => $route) {
            $this->registerWebhook($shop, $accessToken, $topic, $route);
        }
    }

    /**
     * Register individual webhook
     */
    private function registerWebhook(string $shop, string $accessToken, string $topic, string $route): void
    {
        $response = Registry::register($route, $topic, $shop, $accessToken);

        if (! $response->isSuccess()) {
            Log::error(
                "Failed to register $topic webhook for shop $shop with response body: ".
                    print_r($response->getBody(), true)
            );
        }
    }
}
