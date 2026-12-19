<?php

namespace App\Providers;

use App\Support\Session\CompatibleArraySessionHandler;
use App\Support\Session\CompatibleFileSessionHandler;
use Illuminate\Session\SessionManager;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->afterResolving('session', function (SessionManager $session, $app): void {
            $session->extend('file', function ($app) {
                return new CompatibleFileSessionHandler(
                    $app->make('files'),
                    (string) $app['config']->get('session.files'),
                    (int) $app['config']->get('session.lifetime', 120)
                );
            });

            $session->extend('array', function ($app) {
                return new CompatibleArraySessionHandler(
                    (int) $app['config']->get('session.lifetime', 120)
                );
            });
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
