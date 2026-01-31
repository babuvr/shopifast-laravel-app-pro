<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PlanResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $yearlyMonthlyPrice = $this->calculateYearlyMonthlyPrice();
        $yearlyPrice = $this->calculateYearlyPrice();

        return [
            'id' => $this->id,
            'name' => $this->name,
            'description' => $this->description,
            'features' => $this->features,
            'monthly_price' => $this->monthly_price,
            'annual_monthly_price' => $yearlyMonthlyPrice,
            'annual_price' => $yearlyPrice,
            'annual_discount' => $this->annual_discount,
            'is_featured' => $this->is_featured,
            'is_free' => $this->is_free,
            'trial_days' => $this->trial_days,
            'credits' => $this->credits,
            'capped_amount' => $this->capped_amount,
            'currency_symbol' => $this->currency_symbol,
            'currency_code' => $this->currency_code,
            'is_featured' => $this->is_featured,
            'terms' => $this->terms,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }

    /**
     * Calculate the monthly price when paid yearly (with discount applied)
     */
    protected function calculateYearlyMonthlyPrice(): float
    {
        if ($this->is_free) {
            return 0.0;
        }

        $discountMultiplier = (100 - $this->annual_discount) / 100;

        return round($this->monthly_price * $discountMultiplier, 2);
    }

    /**
     * Calculate the total yearly price (monthly price * 12 with discount applied)
     */
    protected function calculateYearlyPrice(): float
    {
        if ($this->is_free) {
            return 0.0;
        }

        return round($this->calculateYearlyMonthlyPrice() * 12, 2);
    }
}
