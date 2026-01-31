<?php

namespace App\Services;

use App\Lib\AuthRedirection;
use App\Lib\EnsureBilling;
use App\Models\Session;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Log;
use Shopify\Auth\OAuth;
use Shopify\Utils;

class AuthService
{
    private WebhookService $webhookService;

    private InstallService $installService;

    public function __construct(WebhookService $webhookService, InstallService $installService)
    {
        $this->webhookService = $webhookService;
        $this->installService = $installService;
    }

    /**
     * Prepare for Shopify OAuth redirect
     *
     * @return \Illuminate\Http\RedirectResponse
     */
    public function prepareRedirect(Request $request)
    {
        try {
            $shop = Utils::sanitizeShopDomain($request->query('shop'));

            // Delete any previously incomplete OAuth sessions
            Session::where('shop', $shop)
                ->whereNull('access_token')
                ->delete();
        } catch (\Exception $e) {
            Log::error($e->getMessage());
            Log::error($e->getTraceAsString());
        }

        return AuthRedirection::redirect($request);
    }

    /**
     * Handle Shopify OAuth callback
     *
     * @return \Illuminate\Http\RedirectResponse
     */
    public function handleCallback(Request $request)
    {
        try {
            $session = OAuth::callback(
                $request->cookie(),
                $request->query(),
                ['App\Lib\CookieHandler', 'saveShopifyCookie']
            );

            $host = $request->query('host');
            $shop = Utils::sanitizeShopDomain($request->query('shop'));

            // Register webhooks
            $this->webhookService->registerWebhooks($shop, $session->getAccessToken());

            // Fetch and process shop details
            $this->installService->start($session);

            // Determine redirect URL
            $redirectUrl = $this->determineRedirectUrl($host, $session);
        } catch (\Exception $e) {
            Log::error($e->getMessage());
            Log::error($e->getTraceAsString());

            return redirect('/?auth_error=1');
        }

        return redirect($redirectUrl);
    }

    /**
     * Determine the appropriate redirect URL
     *
     * @param  \Shopify\Auth\Session  $session
     */
    private function determineRedirectUrl(string $host, $session): string
    {
        $redirectUrl = Utils::getEmbeddedAppUrl($host);

        if (Config::get('shopify.billing.required')) {
            [$hasPayment, $confirmationUrl] = EnsureBilling::check(
                $session,
                Config::get('shopify.billing')
            );

            if (! $hasPayment) {
                $redirectUrl = $confirmationUrl;
            }
        }

        return $redirectUrl;
    }
}
