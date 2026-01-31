<?php

namespace App\Http\Controllers;

use App\Services\SettingsService;
use Illuminate\Http\Request;

class SettingsController extends Controller
{
    protected $settingsService;

    public function __construct(SettingsService $settingsService)
    {
        $this->settingsService = $settingsService;
    }

    public function show(Request $request)
    {
        $session = $request->get('shopifySession');

        return $this->settingsService->getSettings($session->getShop());
    }

    public function update(Request $request)
    {
        $session = $request->get('shopifySession');

        return $this->settingsService->updateSettings(
            $session->getShop(),
            $request->all()
        );
    }
}
