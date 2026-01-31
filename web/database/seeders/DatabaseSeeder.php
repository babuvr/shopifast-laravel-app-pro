<?php

namespace Database\Seeders;

use App\Models\Coupon;
use App\Models\Plan;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        if (Plan::count() === 0) {
            $this->call(PlanSeeder::class);
        }

        if (Coupon::count() === 0) {
            $this->call(CouponSeeder::class);
        }
    }
}
