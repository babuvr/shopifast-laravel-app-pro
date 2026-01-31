<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class User extends Model
{
    protected $fillable = [
        'email',
        'password',
        'name',
        'email_verified_at',
        'role',
    ];

    protected $hidden = [
        'password',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function subscriptions()
    {
        return $this->hasMany(Subscription::class);
    }

    public function shops()
    {
        return $this->hasMany(Shop::class);
    }

    public function sessions()
    {
        return $this->hasMany(Session::class);
    }

    public function activities()
    {
        return $this->hasMany(UserActivity::class);
    }
}
