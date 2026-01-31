<?php

namespace App\Dto;

use App\Enums\ActivityType;
use Illuminate\Http\Request;

class UserActivityData
{
    public function __construct(
        public readonly ActivityType $activityType,
        public readonly string $title,
        public readonly string $details,
        public readonly int $userId,
        public readonly string $shop,
        public readonly ?string $ipAddress = null,
        public readonly ?string $userAgent = null,
        public readonly ?string $location = null,
    ) {}

    //    public static function fromRequest(
    //        ActivityType $type,
    //        string $title,
    //        string $details,
    //        ?Request $request = null
    //    ): self {
    //        $request ??= request();
    //
    //        return new self(
    //            activityType: $type,
    //            title: $title,
    //            details: $details,
    //            userId: auth()->id(),
    //            domain: $request->getHost(),
    //            ipAddress: $request->ip(),
    //            userAgent: $request->userAgent(),
    //            location: null, // You might want to implement IP geolocation here
    //        );
    //    }
}
