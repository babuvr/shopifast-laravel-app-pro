<?php

namespace App\Services;

use App\Models\Charge;
use App\Models\Shop;
use App\Models\User;
use App\Models\UserActivity;
use Carbon\Carbon;

class AnalyticsService
{
    /**
     * Create date range filter for queries
     */
    private function createDateRangeFilter($startDate, $endDate)
    {
        if ($startDate && $endDate) {
            return [
                ['created_at', '>=', new Carbon($startDate)],
                ['created_at', '<=', new Carbon($endDate)],
            ];
        }

        return [];
    }

    /**
     * Get shops with pagination and search
     */
    public function getShops($page, $query, $limit = 10)
    {
        $shopsQuery = Shop::query();

        if ($query) {
            $shopsQuery->where('domain', 'like', "%{$query}%");
        }

        $total_shops = $shopsQuery->count();

        $shops = $shopsQuery->skip(($page - 1) * $limit)
            ->take($limit)
            ->get()
            ->map(function ($shop) {
                return [
                    'id' => $shop->id,
                    'domain' => $shop->domain,
                    'isActive' => $shop->is_active,
                    'shopData' => [
                        'domain' => $shop->shop_data['domain'] ?? '',
                        'email' => $shop->shop_data['email'] ?? '',
                        'country' => $shop->shop_data['country'] ?? '',
                        'currency' => $shop->shop_data['currency'] ?? '',
                    ],
                    'createdAt' => $shop->created_at,
                    'updatedAt' => $shop->updated_at,
                ];
            });

        return [
            'shops' => $shops,
            'total_shops' => $total_shops,
        ];
    }

    /**
     * Get users with pagination, search and role filter
     */
    public function getUsers($page, $query, $limit = 10, $role = null)
    {
        $usersQuery = User::query();

        if ($query) {
            $usersQuery->where('email', 'like', "%{$query}%");
        }

        if ($role) {
            $usersQuery->whereIn('role', explode('.', $role));
        }

        $total_users = $usersQuery->count();

        $users = $usersQuery->skip(($page - 1) * $limit)
            ->take($limit)
            ->get()
            ->map(function ($user) {
                return [
                    'id' => $user->id,
                    'email' => $user->email,
                    'role' => $user->role,
                    'isActive' => $user->is_active,
                    'createdAt' => $user->created_at,
                    'updatedAt' => $user->updated_at,
                ];
            });

        return [
            'users' => $users,
            'total_users' => $total_users,
            'limit' => $limit,
        ];
    }

    /**
     * Calculate growth percentage
     */
    private function calculateGrowth($current, $previous)
    {
        if ($previous == 0 || ! $previous) {
            return 0;
        }

        try {
            return round((($current - $previous) / $previous) * 100, 2);
        } catch (\Exception $error) {
            \Log::error('Growth calculation error: '.$error->getMessage());

            return 0;
        }
    }

    /**
     * Get analytics with date range
     */
    public function getAnalytics($startDate = null, $endDate = null)
    {
        $endDate = $endDate ? new Carbon($endDate) : now();
        $startDate = $startDate ? new Carbon($startDate) : $endDate->copy()->subDays(30);

        // Calculate previous period
        $periodDuration = $endDate->diffInSeconds($startDate);
        $previousFromDate = $startDate->copy()->subSeconds($periodDuration);

        // Current period filter
        $currentFilter = $this->createDateRangeFilter($startDate, $endDate);
        $previousFilter = $this->createDateRangeFilter($previousFromDate, $startDate);

        // Get all metrics
        $totalInstalls = Shop::when($currentFilter, fn ($q) => $q->where($currentFilter))->count();
        $previousInstalls = Shop::when($previousFilter, fn ($q) => $q->where($previousFilter))->count();

        $totalUninstalls = UserActivity::where('activity_type', 'UNINSTALL')
            ->when($currentFilter, fn ($q) => $q->where($currentFilter))
            ->count();
        $previousUninstalls = UserActivity::where('activity_type', 'UNINSTALL')
            ->when($previousFilter, fn ($q) => $q->where($previousFilter))
            ->count();

        $activeMerchants = Shop::where('is_active', true)
            ->when($currentFilter, fn ($q) => $q->where($currentFilter))
            ->count();
        $previousActiveMerchants = Shop::where('is_active', true)
            ->when($previousFilter, fn ($q) => $q->where($previousFilter))
            ->count();

        $earnings = Charge::where('status', 'COMPLETED')
            ->when($currentFilter, fn ($q) => $q->where($currentFilter))
            ->sum('price');
        $previousEarnings = Charge::where('status', 'COMPLETED')
            ->when($previousFilter, fn ($q) => $q->where($previousFilter))
            ->sum('price');

        return [
            'total_install' => $totalInstalls,
            'install_growth' => $this->calculateGrowth($totalInstalls, $previousInstalls),
            'total_uninstall' => $totalUninstalls,
            'uninstall_growth' => $this->calculateGrowth($totalUninstalls, $previousUninstalls),
            'active_merchants' => $activeMerchants,
            'merchants_growth' => $this->calculateGrowth($activeMerchants, $previousActiveMerchants),
            'total_earning' => $earnings ?? 0,
            'earning_growth' => $this->calculateGrowth($earnings ?? 0, $previousEarnings ?? 0),
        ];
    }

    /**
     * Get activities with pagination
     */
    public function getActivities($page, $limit, $startDate = null, $endDate = null)
    {
        $query = UserActivity::query();

        if ($dateFilter = $this->createDateRangeFilter($startDate, $endDate)) {
            $query->where($dateFilter);
        }

        $total_activities = $query->count();

        $activities = $query->skip(($page - 1) * $limit)
            ->take($limit)
            ->get()
            ->map(function ($activity) {
                return [
                    '_id' => $activity->id,
                    'title' => $activity->title,
                    'details' => $activity->details,
                    'activityType' => $activity->activity_type,
                    'shop' => $activity->shop,
                    'user' => $activity->user,
                    'createdAt' => $activity->created_at,
                    'updatedAt' => $activity->updated_at,
                ];
            });

        return [
            'activities' => $activities,
            'total_activities' => $total_activities,
        ];
    }

    /**
     * Get recent activities
     */
    public function getRecentActivities($startDate = null, $endDate = null)
    {
        $query = UserActivity::query();

        if ($dateFilter = $this->createDateRangeFilter($startDate, $endDate)) {
            $query->where($dateFilter);
        }

        return $query->orderBy('created_at', 'desc')
            ->take(6)
            ->get()
            ->map(function ($activity) {
                return [
                    'id' => $activity->id,
                    'title' => $activity->title,
                    'details' => $activity->details,
                    'activityType' => $activity->activity_type,
                    'shop' => $activity->domain,
                    'user' => $activity->user,
                    'createdAt' => $activity->created_at,
                    'updatedAt' => $activity->updated_at,
                ];
            });
    }

    /**
     * Get installations metrics
     */
    public function getInstallations($startDate = null, $endDate = null)
    {
        $endDate = $endDate ? new Carbon($endDate) : now();
        $startDate = $startDate ? new Carbon($startDate) : $endDate->copy()->subDays(90);

        // Generate date range
        $dates = collect(new \DatePeriod($startDate, new \DateInterval('P1D'), $endDate));

        // Get installations grouped by date
        $installations = Shop::whereBetween('created_at', [$startDate, $endDate])
            ->selectRaw('DATE(created_at) as date, COUNT(*) as count')
            ->groupBy('date')
            ->pluck('count', 'date')
            ->toArray();

        // Get uninstallations grouped by date
        $uninstallations = UserActivity::where('activity_type', 'UNINSTALL')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->selectRaw('DATE(created_at) as date, COUNT(*) as count')
            ->groupBy('date')
            ->pluck('count', 'date')
            ->toArray();

        // Format metrics
        $metrics = $dates->map(function ($date) use ($installations, $uninstallations) {
            $dateStr = $date->format('Y-m-d');

            return [
                'date' => $dateStr,
                'installs' => $installations[$dateStr] ?? 0,
                'uninstalls' => $uninstallations[$dateStr] ?? 0,
            ];
        })->values()->all();

        // Calculate totals
        $totals = [
            'installs' => array_sum(array_column($metrics, 'installs')),
            'uninstalls' => array_sum(array_column($metrics, 'uninstalls')),
        ];

        return [
            'metrics' => $metrics,
            'totals' => $totals,
        ];
    }
}
