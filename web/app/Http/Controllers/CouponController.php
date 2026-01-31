<?php

namespace App\Http\Controllers;

use App\Services\CouponService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class CouponController extends Controller
{
    protected $couponService;

    public function __construct(CouponService $couponService)
    {
        $this->couponService = $couponService;
    }

    public function verify(Request $request)
    {
        $session = $request->get('shopifySession');

        try {
            $code = $request->input('code');
            $planId = $request->input('plan');

            $verification = $this->couponService->verify($session, $code, $planId);

            return response()->json($verification, 200);
        } catch (\Exception $e) {
            Log::error($e->getMessage(), ['exception' => $e]);

            return response()->json(['error' => 'Internal Server Error'], 500);
        }
    }
}
