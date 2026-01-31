<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Shopify\Clients\HttpHeaders;
use Shopify\Exception\InvalidWebhookException;
use Shopify\Webhooks\Registry;

class WebhookController extends Controller
{
    /**
     * Handle incoming Shopify webhooks.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function handle(Request $request)
    {
        try {
            $topic = $request->header(HttpHeaders::X_SHOPIFY_TOPIC, '');

            $response = Registry::process(
                $request->header(),
                $request->getContent()
            );

            if (! $response->isSuccess()) {
                $this->logWebhookError($topic, $response->getErrorMessage(), 'processing');

                return response()->json(['message' => "Failed to process '$topic' webhook"], 500);
            }

            return response()->json(['status' => 'success']);
        } catch (InvalidWebhookException $e) {
            $this->logWebhookError($topic, $e->getMessage(), 'validation');

            return response()->json(['message' => "Invalid webhook request for topic '$topic'"], 401);
        } catch (\Exception $e) {
            $this->logWebhookError($topic, $e->getMessage(), 'handling');

            return response()->json(['message' => "Exception when handling '$topic' webhook"], 500);
        }
    }

    /**
     * Log webhook-related errors.
     */
    private function logWebhookError(string $topic, string $message, string $type): void
    {
        Log::error("Webhook {$type} error for topic '$topic': {$message}");
    }
}
