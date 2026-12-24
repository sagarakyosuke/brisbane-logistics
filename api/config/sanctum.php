
<?php

use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\ValidateCsrfToken;
use Laravel\Sanctum\Http\Middleware\AuthenticateSession;
use Laravel\Sanctum\Sanctum;

/*
|--------------------------------------------------------------------------
| Stateful Domains Environment Configuration
|--------------------------------------------------------------------------
*/

$statefulDomains = match (env('APP_ENV')) {
    'production' => [
        'brisbanelogistics.com.au',
    ],

    'staging' => [
        '192.168.254.180:4173',
    ],

    default => [
        // Local development
        'localhost:5173',
        '127.0.0.1:5173',
        'localhost:4173',
        '127.0.0.1:4173',
        'localhost:3000',
        '127.0.0.1:3000',
        'localhost',
        '127.0.0.1',
        '::1',

        // Ubuntu LAN
        '192.168.254.180:4173',
    ],
};

return [

    /*
    |--------------------------------------------------------------------------
    | Stateful Domains
    |--------------------------------------------------------------------------
    */

    'stateful' => $statefulDomains,

    /*
    |--------------------------------------------------------------------------
    | Sanctum Guards
    |--------------------------------------------------------------------------
    */

    'guard' => ['web'],

    /*
    |--------------------------------------------------------------------------
    | Expiration Minutes
    |--------------------------------------------------------------------------
    */

    'expiration' => null,

    /*
    |--------------------------------------------------------------------------
    | Token Prefix
    |--------------------------------------------------------------------------
    */

    'token_prefix' => env('SANCTUM_TOKEN_PREFIX', ''),

    /*
    |--------------------------------------------------------------------------
    | Sanctum Middleware
    |--------------------------------------------------------------------------
    */

    'middleware' => [
        'authenticate_session' => AuthenticateSession::class,
        'encrypt_cookies' => EncryptCookies::class,
        'validate_csrf_token' => ValidateCsrfToken::class,
    ],

];
