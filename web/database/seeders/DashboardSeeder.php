<?php

namespace Database\Seeders;

use Faker\Factory as Faker;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DashboardSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $faker = Faker::create();

        // Clear existing data (optional, but good for fresh seeding)
        DB::table('coupon_usages')->delete();
        DB::table('user_activities')->delete();
        DB::table('coupons')->delete();
        DB::table('charges')->delete();
        DB::table('subscriptions')->delete();
        DB::table('sessions')->delete();
        DB::table('shops')->delete();
        DB::table('plans')->delete();
        DB::table('users')->delete();
        DB::table('cache')->delete();
        DB::table('cache_locks')->delete();
        DB::table('jobs')->delete();
        DB::table('job_batches')->delete();
        DB::table('failed_jobs')->delete();

        // Create users
        $users = [];
        $superAdminCreatedAt = $faker->dateTimeBetween('-6 months', 'now');
        $users[] = DB::table('users')->insertGetId([
            'email' => 'admin@example.com',
            'password' => Hash::make('password'), // Default password
            'name' => 'Super Admin',
            'role' => 'SUPER_ADMIN',
            'email_verified_at' => $faker->dateTimeBetween($superAdminCreatedAt, 'now'),
            'created_at' => $superAdminCreatedAt,
            'updated_at' => $faker->dateTimeBetween($superAdminCreatedAt, 'now'),
        ]);

        for ($i = 0; $i < 21; $i++) {
            $userCreatedAt = $faker->dateTimeBetween('-6 months', 'now');
            $users[] = DB::table('users')->insertGetId([
                'email' => $faker->unique()->safeEmail(),
                'password' => Hash::make('password'),
                'name' => $faker->name(),
                'role' => 'USER',
                'email_verified_at' => $faker->dateTimeBetween($userCreatedAt, 'now'),
                'created_at' => $userCreatedAt,
                'updated_at' => $faker->dateTimeBetween($userCreatedAt, 'now'),
            ]);
        }

        // Create plans
        $plans = [];
        $features = [
            'Unlimited Products',
            'Priority Support',
            'Advanced Analytics',
            'Custom Domain',
            'API Access',
            'Email Marketing',
            'Abandoned Cart Recovery',
        ];
        for ($i = 0; $i < 3; $i++) {
            $planCreatedAt = $faker->dateTimeBetween('-6 months', 'now');
            $monthlyPrice = $faker->randomFloat(2, 29, 299);
            $plans[] = DB::table('plans')->insertGetId([
                'name' => $faker->unique()->words(2, true).' Plan',
                'description' => $faker->sentence(),
                'features' => json_encode($faker->randomElements($features, $faker->numberBetween(1, count($features)))),
                'monthly_price' => $monthlyPrice,
                'annual_discount' => $faker->randomFloat(2, 0, 0.2),
                'is_featured' => $faker->boolean(30),
                'is_free' => $i === 0,
                'trial_days' => $faker->numberBetween(0, 30),
                'credits' => $faker->numberBetween(100, 1000),
                'capped_amount' => $faker->randomFloat(2, 50, 500),
                'currency_symbol' => '$',
                'currency_code' => 'USD',
                'terms' => $faker->paragraph(),
                'created_at' => $planCreatedAt,
                'updated_at' => $faker->dateTimeBetween($planCreatedAt, 'now'),
            ]);
        }

        // Create coupons
        $coupons = [];
        for ($i = 0; $i < 8; $i++) {
            $couponCreatedAt = $faker->dateTimeBetween('-6 months', 'now');
            $type = $faker->randomElement(['FIXED', 'PERCENTAGE']);
            $coupons[] = DB::table('coupons')->insertGetId([
                'name' => $faker->words(3, true).' Discount',
                'code' => strtoupper($faker->unique()->lexify('????????')),
                'discount_amount' => $type === 'FIXED' ? $faker->randomFloat(2, 10, 100) : null,
                'percentage' => $type === 'PERCENTAGE' ? $faker->randomFloat(2, 5, 50) : null,
                'usage_limit' => $faker->numberBetween(10, 1000),
                'user_usage_limit' => $faker->numberBetween(1, 5),
                'expires_at' => $faker->dateTimeBetween('now', '+1 year'),
                'applicable_plans' => json_encode(['ALL']),
                'active' => $faker->boolean(80),
                'type' => $type,
                'duration_limit' => $faker->numberBetween(1, 12),
                'created_at' => $couponCreatedAt,
                'updated_at' => $faker->dateTimeBetween($couponCreatedAt, 'now'),
            ]);
        }

        // Create shops and related data
        foreach ($users as $userId) {
            for ($i = 0; $i < 2; $i++) {
                $shopCreatedAt = $faker->dateTimeBetween('-6 months', 'now');
                $shopId = DB::table('shops')->insertGetId([
                    'domain' => $faker->unique()->domainName(),
                    'contact_email' => $faker->safeEmail(),
                    'email' => $faker->safeEmail(),
                    'iana_timezone' => $faker->randomElement(\DateTimeZone::listIdentifiers()),
                    'name' => $faker->company(),
                    'plan' => $faker->randomElement(['basic', 'pro', 'premium']),
                    'primary_domain' => $faker->domainName(),
                    'storefront_url' => $faker->url(),
                    'description' => $faker->sentence(),
                    'settings' => json_encode(['notifications' => $faker->boolean(), 'language' => $faker->languageCode()]),
                    'is_active' => $faker->boolean(90),
                    'user_id' => $userId,
                    'created_at' => $shopCreatedAt,
                    'updated_at' => $faker->dateTimeBetween($shopCreatedAt, 'now'),
                ]);

                // Create sessions for the shop
                DB::table('sessions')->insert([
                    'session_id' => $faker->uuid(),
                    'shop' => DB::table('shops')->where('id', $shopId)->value('domain'),
                    'is_online' => $faker->boolean(80),
                    'state' => $faker->uuid(),
                    'scope' => 'read_products,write_orders',
                    'access_token' => $faker->sha256(),
                    'expires_at' => $faker->dateTimeBetween('now', '+1 week'),
                    'user_id' => $userId,
                    'user_first_name' => $faker->firstName(),
                    'user_last_name' => $faker->lastName(),
                    'user_email' => DB::table('users')->where('id', $userId)->value('email'),
                    'user_email_verified' => $faker->boolean(90),
                    'account_owner' => $faker->boolean(70),
                    'locale' => $faker->locale(),
                    'collaborator' => $faker->boolean(30),
                    'created_at' => $faker->dateTimeBetween($shopCreatedAt, 'now'),
                    'updated_at' => $faker->dateTimeBetween($shopCreatedAt, 'now'),
                ]);

                // Create subscriptions for the shop
                DB::table('subscriptions')->insert([
                    'shop_id' => $shopId,
                    'plan_id' => $faker->randomElement($plans),
                    'start_date' => $faker->dateTimeBetween($shopCreatedAt, 'now'),
                    'end_date' => $faker->dateTimeBetween('now', '+1 year'),
                    'status' => $faker->randomElement(['active', 'cancelled', 'expired']),
                    'capped_amount' => $faker->randomFloat(2, 50, 500),
                    'shopify_subscription_id' => $faker->randomNumber(7),
                    'interval' => $faker->randomElement(['EVERY_30_DAYS', 'ANNUAL']),
                    'created_at' => $faker->dateTimeBetween($shopCreatedAt, 'now'),
                    'updated_at' => $faker->dateTimeBetween($shopCreatedAt, 'now'),
                ]);

                // Create charges for the shop
                for ($j = 0; $j < $faker->numberBetween(1, 3); $j++) {
                    $chargeCreatedAt = $faker->dateTimeBetween($shopCreatedAt, 'now');
                    DB::table('charges')->insert([
                        'shopify_charge_id' => $faker->unique()->randomNumber(7),
                        'test' => $faker->boolean(20),
                        'status' => $faker->randomElement(['PENDING', 'COMPLETED', 'FAILED']),
                        'name' => $faker->words(2, true).' Charge',
                        'type' => $faker->randomElement(['ONE_TIME', 'RECURRING']),
                        'price' => $faker->randomFloat(2, 10, 200),
                        'currency' => 'USD',
                        'payment_method' => $faker->randomElement(['SHOPIFY', 'STRIPE', 'LEMON_SQUEEZY', 'PADDLE']),
                        'plan_id' => $faker->randomElement($plans),
                        'billing_on' => $faker->dateTimeBetween($chargeCreatedAt, '+1 month'),
                        'activated_on' => $faker->dateTimeBetween($chargeCreatedAt, '+2 months'),
                        'trial_days' => $faker->numberBetween(0, 14),
                        'trial_ends_on' => $faker->dateTimeBetween($chargeCreatedAt, '+3 weeks'),
                        'cancelled_on' => $faker->boolean(10) ? $faker->dateTimeBetween($chargeCreatedAt, '+6 months') : null,
                        'created_at' => $chargeCreatedAt,
                        'updated_at' => $faker->dateTimeBetween($chargeCreatedAt, 'now'),
                    ]);
                }

                // Create coupon usages for the shop
                if ($faker->boolean(30)) {
                    DB::table('coupon_usages')->insert([
                        'coupon_id' => $faker->randomElement($coupons),
                        'user_id' => $userId,
                        'shop' => DB::table('shops')->where('id', $shopId)->value('domain'),
                        'shopify_charge_id' => $faker->randomNumber(7),
                        'used_at' => $faker->dateTimeBetween($shopCreatedAt, 'now'),
                        'created_at' => $faker->dateTimeBetween($shopCreatedAt, 'now'),
                        'updated_at' => $faker->dateTimeBetween($shopCreatedAt, 'now'),
                    ]);
                }

                // Create user activities for the shop
                for ($k = 0; $k < 5; $k++) {
                    $activityCreatedAt = $faker->dateTimeBetween($shopCreatedAt, 'now');
                    DB::table('user_activities')->insert([
                        'activity_type' => $faker->randomElement(['login', 'settings_update', 'uninstall', 'billing']),
                        'title' => $faker->sentence(),
                        'details' => $faker->paragraph(),
                        'ip_address' => $faker->ipv4(),
                        'user_agent' => $faker->userAgent(),
                        'location' => $faker->city(),
                        'domain' => DB::table('shops')->where('id', $shopId)->value('domain'),
                        'user_id' => $userId,
                        'created_at' => $activityCreatedAt,
                        'updated_at' => $faker->dateTimeBetween($activityCreatedAt, 'now'),
                    ]);
                }
            }
        }

        // Create cache entries
        DB::table('cache')->insert([
            'key' => 'my_cache_key',
            'value' => serialize(['data' => 'some cached data']),
            'expiration' => now()->addMinutes(60)->timestamp,
        ]);

        // Create job queue entries
        for ($i = 0; $i < 5; $i++) {
            DB::table('jobs')->insert([
                'queue' => 'default',
                'payload' => json_encode(['job' => 'App\\Jobs\\ExampleJob', 'data' => ['param' => $faker->word()]]),
                'attempts' => 0,
                'reserved_at' => null,
                'available_at' => now()->timestamp,
                'created_at' => now()->timestamp,
            ]);
        }

        // Create failed job entries
        if ($faker->boolean(10)) {
            DB::table('failed_jobs')->insert([
                'uuid' => $faker->uuid(),
                'connection' => 'database',
                'queue' => 'default',
                'payload' => json_encode(['job' => 'App\\Jobs\\FailedJob', 'data' => ['error' => $faker->sentence()]]),
                'exception' => $faker->text(),
                'failed_at' => now(),
            ]);
        }
    }
}
