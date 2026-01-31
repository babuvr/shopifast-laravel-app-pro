<?php

namespace App\Dto;

class SubscriptionDto
{
    private ?string $confirmationUrl;

    private ?string $subscriptionId;

    private ?string $status;

    /**
     * SubscriptionDto constructor.
     */
    public function __construct(
        ?string $confirmationUrl = null,
        ?string $subscriptionId = null,
        ?string $status = null
    ) {
        $this->confirmationUrl = $confirmationUrl;
        $this->subscriptionId = $subscriptionId;
        $this->status = $status;
    }

    /**
     * Get confirmation URL
     */
    public function getConfirmationUrl(): ?string
    {
        return $this->confirmationUrl;
    }

    /**
     * Get subscription ID
     */
    public function getSubscriptionId(): ?string
    {
        return $this->subscriptionId;
    }

    /**
     * Get subscription status
     */
    public function getStatus(): ?string
    {
        return $this->status;
    }

    /**
     * Convert to array
     */
    public function toArray(): array
    {
        return [
            'confirmationUrl' => $this->confirmationUrl,
            'subscriptionId' => $this->subscriptionId,
            'status' => $this->status,
        ];
    }
}
