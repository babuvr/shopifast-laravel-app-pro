<?php

namespace App\Http\Controllers;

use App\Services\AnalyticsService;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Log;

class AnalyticsController extends Controller
{
    protected $analyticsService;

    public function __construct(AnalyticsService $analyticsService)
    {
        $this->analyticsService = $analyticsService;
    }

    public function shops(Request $request)
    {
        try {
            $page = $request->query('page', 1);
            $query = $request->query('q', '');
            $limit = $request->query('limit', 10);

            $shops = $this->analyticsService->getShops($page, $query, $limit);

            return response()->json($shops, Response::HTTP_OK);
        } catch (\Exception $error) {
            Log::error($error);

            return response()->json(['error' => 'Internal Server Error'], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function users(Request $request)
    {
        try {
            $page = $request->query('page', 1);
            $query = $request->query('q', '');
            $limit = $request->query('limit', 10);
            $role = $request->query('role', '');

            $users = $this->analyticsService->getUsers($page, $query, $limit, $role);

            return response()->json($users, Response::HTTP_OK);
        } catch (\Exception $error) {
            Log::error($error);

            return response()->json(['error' => 'Internal Server Error'], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function analytics(Request $request)
    {
        try {
            $startDate = $request->query('start_date');
            $endDate = $request->query('end_date');

            $analytics = $this->analyticsService->getAnalytics($startDate, $endDate);

            return response()->json($analytics, Response::HTTP_OK);
        } catch (\Exception $error) {
            Log::error($error);

            return response()->json(['error' => 'Internal Server Error'], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function activities(Request $request)
    {
        try {
            $startDate = $request->query('start_date');
            $endDate = $request->query('end_date');

            $activities = $this->analyticsService->getActivities($startDate, $endDate);

            return response()->json($activities, Response::HTTP_OK);
        } catch (\Exception $error) {
            Log::error($error);

            return response()->json(['error' => 'Internal Server Error'], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function recentActivities(Request $request)
    {
        try {
            $startDate = $request->query('start_date');
            $endDate = $request->query('end_date');

            $activities = $this->analyticsService->getRecentActivities($startDate, $endDate);

            return response()->json($activities, Response::HTTP_OK);
        } catch (\Exception $error) {
            Log::error($error);

            return response()->json(['error' => 'Internal Server Error'], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function installations(Request $request)
    {
        try {
            $startDate = $request->query('start_date');
            $endDate = $request->query('end_date');

            $installations = $this->analyticsService->getInstallations($startDate, $endDate);

            return response()->json($installations, Response::HTTP_OK);
        } catch (\Exception $error) {
            Log::error($error);

            return response()->json(['error' => 'Internal Server Error'], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }
}
