<?php

use App\Http\Controllers\AnalyticsController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BillingController;
use App\Http\Controllers\CouponController;
use App\Http\Controllers\PlanController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\UserActivityController;
use App\Http\Controllers\WebhookController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Shopify\Context;
use Shopify\Utils;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Webhooks
Route::group(['prefix' => 'api'], function () {
    Route::post('/webhooks', [WebhookController::class, 'handle'])
        ->name('webhooks.handle')
        ->withoutMiddleware(['csrf']);
});

// Authentication
Route::group(['prefix' => 'api/auth'], function () {
    Route::get('/', [AuthController::class, 'redirect'])
        ->name('shopify.auth.redirect');
    Route::get('/callback', [AuthController::class, 'callback'])
        ->name('shopify.auth.callback');
});

// Protected Routes
Route::group(['prefix' => 'api', 'middleware' => ['shopify.auth']], function () {
    // Settings
    Route::controller(SettingsController::class)->group(function () {
        Route::get('/settings', 'show');
        Route::put('/settings', 'update');
    });

    // Activity
    Route::get('/activity/billing', [UserActivityController::class, 'billing']);

    // Coupon
    Route::post('/coupons/verify', [CouponController::class, 'verify']);

    // Plans
    Route::get('/plans', [PlanController::class, 'index']);

    // Billing
    Route::group(['prefix' => 'billing'], function () {
        Route::get('/plans', [PlanController::class, 'index'])
            ->name('billing.plans.index');
        Route::post('/', [BillingController::class, 'upgrade'])
            ->name('billing.upgrade');
        Route::post('/downgrade', [BillingController::class, 'cancel'])
            ->name('billing.cancel');
        Route::get('/active-plans', [BillingController::class, 'active'])
            ->name('billing.active-plan');
    });
});

//    Admin Routes
Route::group([
    'prefix' => 'api/admin',
    'middleware' => ['clerk.auth'],
], function () {
    Route::get('/shops', [AnalyticsController::class, 'shops']);
    Route::get('/users', [AnalyticsController::class, 'users']);
    Route::get('/analytics', [AnalyticsController::class, 'analytics']);
    Route::get('/activities', [AnalyticsController::class, 'activities']);
    Route::get('/activities/recent', [AnalyticsController::class, 'recentActivities']);
    Route::get('/installations', [AnalyticsController::class, 'installations']);
});

/*
|--------------------------------------------------------------------------
| Fallback Route
|--------------------------------------------------------------------------
*/

Route::fallback(function (Request $request) {
    if (Context::$IS_EMBEDDED_APP && $request->query('embedded', false) === '1') {
        $path = env('APP_ENV') === 'production' || env('APP_ENV') === 'staging'
            ? public_path('index.html')
            : base_path('frontend/index.html');
        $fileContent = file_get_contents($path);
        $fileContent = str_replace('%VITE_SHOPIFY_API_KEY%', config('shopify.api_key'), $fileContent);

        return response($fileContent, 200)
            ->header('Content-Type', 'text/html');
    }

    return redirect(
        Utils::getEmbeddedAppUrl($request->query('host', null)).'/'.$request->path()
    );
})->middleware('shopify.installed');
