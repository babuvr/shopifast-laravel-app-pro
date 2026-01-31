<?php

namespace App\Enums;

enum ActivityType: string
{
    // App Lifecycle Events
    case INSTALL = 'install';
    case UNINSTALL = 'uninstall';
    case UPGRADE = 'upgrade';
    case DOWNGRADE = 'downgrade';
    case CANCEL = 'cancel';

    // Authentication Events
    case LOGIN = 'login';
    case LOGOUT = 'logout';

    // Subscription Events
    case SUBSCRIPTION_CREATE = 'subscription_create';
    case SUBSCRIPTION_UPDATE = 'subscription_update';
    case SUBSCRIPTION_PAUSE = 'subscription_pause';
    case SUBSCRIPTION_RESUME = 'subscription_resume';

    // Settings Events
    case SETTINGS_UPDATE = 'settings_update';

    public function label(): string
    {
        return match ($this) {
            // App Lifecycle Labels
            self::INSTALL => 'App Installation',
            self::UNINSTALL => 'App Uninstallation',
            self::UPGRADE => 'Plan Upgrade',
            self::DOWNGRADE => 'Plan Downgrade',
            self::CANCEL => 'Subscription Cancellation',

            // Authentication Labels
            self::LOGIN => 'User Login',
            self::LOGOUT => 'User Logout',

            // Subscription Labels
            self::SUBSCRIPTION_CREATE => 'Subscription Created',
            self::SUBSCRIPTION_UPDATE => 'Subscription Updated',
            self::SUBSCRIPTION_PAUSE => 'Subscription Paused',
            self::SUBSCRIPTION_RESUME => 'Subscription Resumed',

            // Settings Labels
            self::SETTINGS_UPDATE => 'Settings Updated',

        };
    }

    public function description(): string
    {
        return match ($this) {
            // App Lifecycle Descriptions
            self::INSTALL => 'The app was installed on a Shopify store',
            self::UNINSTALL => 'The app was uninstalled from a Shopify store',
            self::UPGRADE => 'The app subscription was upgraded to a higher plan',
            self::DOWNGRADE => 'The app subscription was downgraded to a lower plan',
            self::CANCEL => 'The app subscription was cancelled',

            // Authentication Descriptions
            self::LOGIN => 'User logged into the application',
            self::LOGOUT => 'User logged out of the application',

            // Subscription Descriptions
            self::SUBSCRIPTION_CREATE => 'A new subscription was created',
            self::SUBSCRIPTION_UPDATE => 'An existing subscription was modified',
            self::SUBSCRIPTION_PAUSE => 'A subscription was temporarily paused',
            self::SUBSCRIPTION_RESUME => 'A paused subscription was resumed',

            // Settings Descriptions
            self::SETTINGS_UPDATE => 'Application settings were modified',

        };
    }
}
