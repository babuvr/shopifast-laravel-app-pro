<?php

namespace App\Services;

use Illuminate\Support\Facades\Log;

class EmailService
{
    public function sendWelcomeEmail($email, $name)
    {
        Log::info("Sending email to : ($email)");
    }
}
