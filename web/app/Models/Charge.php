<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Charge extends Model
{
    protected $fillable = [
        'shopify_charge_id',
        'test',
        'status',
        'name',
        'type',
        'price',
        'currency',
        'payment_method',
        'plan_id',
        'billing_on',
        'activated_on',
        'trial_days',
        'trial_ends_on',
        'cancelled_on',
    ];

    protected $casts = [
        'test' => 'boolean',
        'price' => 'float',
        'trial_days' => 'integer',
        'billing_on' => 'datetime',
        'activated_on' => 'datetime',
        'trial_ends_on' => 'datetime',
        'cancelled_on' => 'datetime',
        'shopify_charge_id' => 'integer',
    ];

    // Enum constants for status
    const STATUS_PENDING = 'PENDING';

    const STATUS_COMPLETED = 'COMPLETED';

    const STATUS_FAILED = 'FAILED';

    // Enum constants for type
    const TYPE_ONE_TIME = 'ONE_TIME';

    const TYPE_RECURRING = 'RECURRING';

    // Enum constants for payment method
    const PAYMENT_METHOD_SHOPIFY = 'SHOPIFY';

    const PAYMENT_METHOD_STRIPE = 'STRIPE';

    const PAYMENT_METHOD_LEMON_SQUEEZY = 'LEMON_SQUEEZY';

    const PAYMENT_METHOD_PADDLE = 'PADDLE';

    // Helper method to check if charge is completed
    public function isCompleted(): bool
    {
        return $this->status === self::STATUS_COMPLETED;
    }

    // Helper method to check if charge is pending
    public function isPending(): bool
    {
        return $this->status === self::STATUS_PENDING;
    }

    // Helper method to check if charge is failed
    public function isFailed(): bool
    {
        return $this->status === self::STATUS_FAILED;
    }

    // Helper method to check if charge is recurring
    public function isRecurring(): bool
    {
        return $this->type === self::TYPE_RECURRING;
    }

    // Helper method to check if charge is in trial period
    public function isInTrial(): bool
    {
        if (! $this->trial_ends_on) {
            return false;
        }

        return now()->lt($this->trial_ends_on);
    }
}
