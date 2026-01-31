<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class PlanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $plans = [
            [
                'name' => 'Free',
                'description' => 'Perfect for new stores looking to kickstart their online presence',
                'features' => json_encode([
                    'Basic API Access (limited endpoints)',
                    'Up to 3 Vendors',
                    'Up to 100 Products per Vendor',
                    'Standard support via email',
                    'Access to beginner tutorials',
                ]),
                'monthly_price' => 0,
                'annual_discount' => 0,
                'is_featured' => false,
                'is_free' => true,
                'trial_days' => 14,
                'credits' => 20,
                'capped_amount' => 0,
                'currency_symbol' => '$',
                'currency_code' => 'USD',
                'is_featured' => false,
                'terms' => 'Free forever',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Pro',
                'description' => 'Tailored for established stores with growing needs',
                'features' => json_encode([
                    'Extended API Access (additional endpoints)',
                    'Unlimited Vendors',
                    'Unlimited Products per Vendor',
                    'Priority email support',
                    'Advanced analytics dashboard',
                ]),
                'monthly_price' => 99,
                'annual_discount' => 20, // Calculated from the 20% discount mentioned in the data
                'is_featured' => true,
                'is_free' => false,
                'trial_days' => 14,
                'credits' => 200,
                'capped_amount' => 500,
                'currency_symbol' => '$',
                'currency_code' => 'USD',
                'is_featured' => true,
                'terms' => 'Billed annually',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Ultimate',
                'description' => 'The pinnacle plan for high-volume stores seeking top-tier features',
                'features' => json_encode([
                    'Everything from Pro plan',
                    'Dedicated account manager',
                    'Customizable API endpoints',
                    '24/7 VIP support',
                    'Exclusive access to beta features',
                ]),
                'monthly_price' => 199,
                'annual_discount' => 20, // Calculated from the 20% discount mentioned in the data
                'is_featured' => false,
                'is_free' => false,
                'trial_days' => 14,
                'credits' => 500,
                'capped_amount' => 1000,
                'currency_symbol' => '$',
                'currency_code' => 'USD',
                'is_featured' => false,
                'terms' => 'Billed annually',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        foreach ($plans as $plan) {
            DB::table('plans')->insert($plan);
        }
    }
}
