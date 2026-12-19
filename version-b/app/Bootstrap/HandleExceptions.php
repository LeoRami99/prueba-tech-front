<?php

namespace App\Bootstrap;

use Illuminate\Contracts\Foundation\Application;
use Illuminate\Foundation\Bootstrap\HandleExceptions as BaseHandleExceptions;

/**
 * Extiende el bootstrapper de excepciones de Laravel para evitar avisos recursivos
 * E_DEPRECATED de PHP 8.6+ (ej. spl_object_hash en Illuminate\Container\Container)
 * mientras preserva intacto el manejo de errores y excepciones del framework.
 */
class HandleExceptions extends BaseHandleExceptions
{
    public function bootstrap(Application $app): void
    {
        static::$reservedMemory = str_repeat('x', 32768);

        static::$app = $app;

        $levels = E_ALL & ~E_DEPRECATED & ~E_USER_DEPRECATED;

        error_reporting($levels);

        set_error_handler($this->forwardsTo('handleError'), $levels);

        set_exception_handler($this->forwardsTo('handleException'));

        register_shutdown_function($this->forwardsTo('handleShutdown'));

        if (! $app->environment('testing')) {
            ini_set('display_errors', 'Off');
        }
    }

    protected function shouldIgnoreDeprecationErrors(): bool
    {
        return true;
    }
}
