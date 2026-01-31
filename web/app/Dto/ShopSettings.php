<?php

namespace App\Dto;

use Illuminate\Contracts\Database\Eloquent\Castable;
use Illuminate\Contracts\Database\Eloquent\CastsAttributes;
use InvalidArgumentException;

class ShopSettings implements Castable
{
    private array $allowedGeneralSettings = ['language', 'timezone'];

    private array $allowedUserInfo = ['display_name', 'email', 'website'];

    public function __construct(
        public array $general_settings,
        public array $user_info
    ) {
        $this->validateSettings();
    }

    private function validateSettings(): void
    {
        foreach ($this->general_settings as $key => $value) {
            if (! in_array($key, $this->allowedGeneralSettings)) {
                throw new InvalidArgumentException("Invalid general setting key: {$key}");
            }
        }

        foreach ($this->user_info as $key => $value) {
            if (! in_array($key, $this->allowedUserInfo)) {
                throw new InvalidArgumentException("Invalid user info key: {$key}");
            }
        }
    }

    public static function castUsing(array $arguments): CastsAttributes
    {
        return new class implements CastsAttributes
        {
            public function get($model, $key, $value, $attributes)
            {
                $settings = json_decode($value, true) ?: ['general_settings' => [], 'user_info' => []];

                return new ShopSettings(
                    general_settings: $settings['general_settings'] ?? [],
                    user_info: $settings['user_info'] ?? []
                );
            }

            public function set($model, $key, $value, $attributes)
            {
                if ($value instanceof ShopSettings) {
                    return json_encode([
                        'general_settings' => $value->general_settings,
                        'user_info' => $value->user_info,
                    ]);
                }

                return json_encode($value);
            }
        };
    }
}
