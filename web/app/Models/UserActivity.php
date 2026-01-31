<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserActivity extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array<string>
     */
    protected $fillable = [
        'activity_type',
        'title',
        'details',
        'ip_address',
        'user_agent',
        'location',
        'domain',
        'user_id',
    ];

    /**
     * Get the shop that owns the activity.
     */
    public function shop(): BelongsTo
    {
        return $this->belongsTo(Shop::class, 'domain', 'shop');
    }

    /**
     * Get the user that owns the activity.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
