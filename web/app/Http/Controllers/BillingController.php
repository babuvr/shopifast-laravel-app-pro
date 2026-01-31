<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpgradeRequest;
use App\Services\BillingService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpFoundation\Response;

class BillingController extends Controller
{
    /**
     * Create a new controller instance.
     */
    public function __construct(
        private readonly BillingService $billingService
    ) {}

    /**
     * Upgrade subscription
     */
    public function upgrade(UpgradeRequest $request): JsonResponse
    {
        try {
            $validated = $request->validated();
            $session = $request->get('shopifySession');

            $subscriptionDto = $this->billingService->upgrade(
                $validated['plan_id'],
                $validated['is_annual'],
                // $validated['coupon'],
                // check if 'coupon is exists in the validated
                isset($validated['coupon']) ? $validated['coupon'] : null,
                $session
            );

            return response()->json([
                'status' => 'success',
                'data' => $subscriptionDto->toArray(),
            ]);
        } catch (\Exception $e) {
            Log::error('Subscription Upgrade Error: '.$e->getMessage());

            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage() ?: 'An error occurred while processing the subscription upgrade',
            ], $e->getCode() ?: Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Cancel subscription
     */
    public function cancel(Request $request): JsonResponse
    {
        try {
            $session = $request->get('shopifySession');
            $subscriptionDto = $this->billingService->cancel($session);

            return response()->json([
                'status' => 'success',
                'data' => $subscriptionDto->toArray(),
            ]);
        } catch (\Exception $e) {
            Log::error('Subscription Cancellation Error: '.$e->getMessage());

            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage() ?: 'An error occurred while processing the subscription cancellation',
            ], $e->getCode() ?: Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * Get active plan data
     */
    public function active(Request $request): JsonResponse
    {
        try {
            $session = $request->get('shopifySession');
            $activePlanData = $this->billingService->getActivePlanInfo($session);

            return response()->json([
                'status' => 'success',
                'data' => $activePlanData,
            ]);
        } catch (\Exception $e) {
            Log::error('Subscription Active Error: '.$e->getMessage());

            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage() ?: 'An error occurred while processing the active subscription',
            ], $e->getCode() ?: Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
