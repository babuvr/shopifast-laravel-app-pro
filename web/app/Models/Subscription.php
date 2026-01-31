<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Subscription extends Model
{
    protected $fillable = [
        'shop_id',
        'plan_id',
        'start_date',
        'end_date',
        'status',
        'capped_amount',
        'shopify_subscription_id',
        'interval',
    ];

    protected $casts = [
        'start_date' => 'datetime',
        'end_date' => 'datetime',
        'capped_amount' => 'float',
    ];

    public function shop()
    {
        return $this->belongsTo(User::class, 'shop_id');
    }

    public function plan()
    {
        return $this->belongsTo(Plan::class);
    }
}
