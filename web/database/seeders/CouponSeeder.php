<?php

namespace Database\Seeders;

use App\Enums\CouponType;
use App\Models\Coupon;
use App\Models\Plan;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class CouponSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Fetch all plan IDs
        $planIds = Plan::all()->pluck('id')->toArray();

        // Seeding the first coupon
        Coupon::create([
            'name' => '$10 Discount Coupon',
            'code' => 'DISCOUNT10',
            'discount_amount' => 10,
            'percentage' => null,
            'usage_limit' => 100,
            'user_usage_limit' => 10,
            'expires_at' => Carbon::now()->addMonth(), // Expiration date 1 month from now
            'applicable_plans' => $planIds, // Automatically cast to JSON by the model
            'active' => true,
            'type' => CouponType::FIXED,
            'duration_limit' => 1,
        ]);

        // Seeding the second coupon
        Coupon::create([
            'name' => '%20 Discount Coupon',
            'code' => 'DISCOUNT20',
            'discount_amount' => null,
            'percentage' => 0.2,
            'usage_limit' => 50,
            'user_usage_limit' => 5,
            'expires_at' => Carbon::now()->addMonth(), // Expiration date 1 month from now
            'applicable_plans' => $planIds, // Automatically cast to JSON by the model
            'active' => true,
            'type' => CouponType::PERCENTAGE,
            'duration_limit' => 1,
        ]);
    }
}
