<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Coupon extends Model
{
    protected $fillable = [
        'name',
        'code',
        'discount_amount',
        'percentage',
        'usage_limit',
        'user_usage_limit',
        'expires_at',
        'applicable_plans',
        'active',
        'type',
        'duration_limit',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
        'applicable_plans' => 'array',
        'active' => 'boolean',
        'discount_amount' => 'float',
        'percentage' => 'float',
        'usage_limit' => 'integer',
        'user_usage_limit' => 'integer',
        'duration_limit' => 'integer',
    ];

    public function couponUsage()
    {
        return $this->hasMany(CouponUsage::class);
    }
}
