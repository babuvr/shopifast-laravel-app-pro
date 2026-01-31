<?php

namespace App\Listeners;

use App\Events\UserActivityLogged;
use App\Models\UserActivity;

class LogUserActivity
{
    public function __construct(
        private readonly UserActivity $userActivity
    ) {}

    public function handle(UserActivityLogged $event): void
    {
        $this->userActivity->create([
            'activity_type' => $event->activityData->activityType->value,
            'title' => $event->activityData->title,
            'details' => $event->activityData->details,
            'user_id' => $event->activityData->userId,
            'domain' => $event->activityData->shop,
            'ip_address' => $event->activityData->ipAddress,
            'user_agent' => $event->activityData->userAgent,
            'location' => $event->activityData->location,
        ]);
    }
}
