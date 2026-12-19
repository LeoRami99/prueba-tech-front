<?php

use App\Bootstrap\HandleExceptions as AppHandleExceptions;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Bootstrap\HandleExceptions as FrameworkHandleExceptions;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

error_reporting(E_ALL & ~E_DEPRECATED & ~E_USER_DEPRECATED);

$app = Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        //
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();

$app->singleton(FrameworkHandleExceptions::class, AppHandleExceptions::class);

return $app;
