<?php

namespace App\Services;

use App\Enums\CouponType;
use App\Models\Coupon;
use App\Models\CouponUsage;
use App\Models\Plan;
use App\Models\Shop;
use Illuminate\Support\Carbon;

class CouponService
{
    public function verify($session, $code, $planId)
    {
        $coupon = Coupon::where('code', $code)->first();
        $coupons = Coupon::all();

        if (! $coupon) {
            return [
                'sucess' => false,
                'error' => 'Not found',
            ];
        }

        if ($this->isCouponExpired($coupon)) {
            return [
                'sucess' => false,
                'error' => 'expired',
            ];
        }

        if (! $coupon->active) {
            return [
                'sucess' => false,
                'error' => 'not active',
            ];
        }

        if (! $this->isPlanApplicable($coupon, $planId)) {
            return [
                'sucess' => false,
                'error' => 'not applicable plan',
            ];
        }

        if (! $coupon || $this->isCouponExpired($coupon) || ! $coupon->active || ! $this->isPlanApplicable($coupon, $planId)) {
            return [
                'success' => false,
                'error' => 'This code is invalid.',
            ];
        }

        $couponUsage = $this->getCouponUsageCount($coupon->id);

        if ($couponUsage >= $coupon->usage_limit) {
            return [
                'success' => false,
                'error' => 'This code has reached its usage limit.',
            ];
        }

        $shop = $this->getShopWithUser($session->getShop());

        if (! $shop) {
            return [
                'success' => false,
                'error' => 'Shop not found.',
            ];
        }

        $userCouponUsage = $this->getUserCouponUsageCount($coupon->id, $shop->user->id);

        if ($userCouponUsage >= $coupon->user_usage_limit) {
            return [
                'success' => false,
                'error' => 'This code has reached its usage limit for this user.',
            ];
        }

        $plan = Plan::where('id', $planId)->select('name')->first();

        $message = '';
        if ($coupon->type === CouponType::FIXED) {
            $message = "{$coupon->discount_amount}$ OFF {$plan->name} plan";
        } else {
            $message = "{$coupon->percentage}% OFF {$plan->name} plan";
        }

        return [
            'success' => true,
            'message' => 'Coupon is valid.',
            'data' => [
                'code' => $coupon->code,
                'message' => $message,
            ],
        ];
    }

    private function isCouponExpired($coupon)
    {
        return Carbon::parse($coupon->expires_at)->lt(Carbon::now());

        //        return $coupon->expires_at < Carbon::now();
    }

    private function isPlanApplicable($coupon, $planId)
    {
        $availablePlans = $coupon->applicable_plans;

        // If no plans are specified, the coupon is applicable to all plans
        if (empty($availablePlans)) {
            return true;
        }

        return in_array($planId, $availablePlans);
    }

    private function getCouponUsageCount($couponId)
    {
        return CouponUsage::where('coupon_id', $couponId)->count();
    }

    private function getUserCouponUsageCount($couponId, $userId)
    {
        return CouponUsage::where('coupon_id', $couponId)->where('user_id', $userId)->count();
    }

    private function getShopWithUser($shop)
    {
        return Shop::with('user')->where('domain', $shop)->first();
    }
}
