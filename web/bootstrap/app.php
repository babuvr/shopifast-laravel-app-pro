<?php

use App\Http\Middleware\AccessControlHeaders;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->validateCsrfTokens(
            except: ['*']
        );
        $middleware->alias([
            'shopify.installed' => \App\Http\Middleware\EnsureShopifyInstalled::class,
            'shopify.auth' => \App\Http\Middleware\EnsureShopifySession::class,
            'clerk.auth' => \App\Http\Middleware\ClerkAuthMiddleware::class,

        ]);
        $middleware->append(AccessControlHeaders::class);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
