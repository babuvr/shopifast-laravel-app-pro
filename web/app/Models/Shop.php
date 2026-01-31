<?php

namespace App\Models;

use App\Dto\ShopSettings;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use InvalidArgumentException;

class Shop extends Model
{
    protected $fillable = [
        'domain',
        'name',
        'contact_email',
        'email',
        'iana_timezone',
        'plan',
        'primary_domain',
        'storefront_url',
        'description',
        'settings',
        'user_id',
    ];

    protected $casts = [
        'settings' => ShopSettings::class,
        'is_active' => 'boolean',
    ];

    public function setSetting(string $key, $value): void
    {
        $allowedKeys = [
            'general_settings.language',
            'general_settings.timezone',
            'user_info.display_name',
            'user_info.email',
            'user_info.website',
        ];

        if (! in_array($key, $allowedKeys)) {
            throw new InvalidArgumentException("Invalid setting key: {$key}");
        }

        $settings = $this->settings ?? [];
        data_set($settings, $key, $value);
        $this->settings = $settings;
    }

    public function subscription(): HasOne
    {
        return $this->hasOne(Subscription::class);
    }

    public function userActivities(): HasMany
    {
        return $this->hasMany(UserActivity::class);
    }

    public function user(): BelongsTo
    {
        return $this->BelongsTo(User::class);
    }
}
