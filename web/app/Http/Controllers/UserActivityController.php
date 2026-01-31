<?php

namespace App\Http\Controllers;

use App\Http\Resources\UserActivityResource;
use App\Models\UserActivity;
use Illuminate\Http\Request;

class UserActivityController extends Controller
{
    public function billing(Request $request)
    {
        $session = $request->get('shopifySession');
        $shopDomain = $session->getShop();

        $activities = UserActivity::where('domain', $shopDomain)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => UserActivityResource::collection($activities),
        ], 200);
    }
}
