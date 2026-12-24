
<?php

$allowedOrigins = match (env('APP_ENV')) {
    'production' => [
        'https://brisbanelogistics.com.au',
    ],

    'staging' => [
        'http://192.168.254.180:4173',
    ],

    default => [
        // Local development
        'http://localhost:5173',
        'http://localhost:4173',
        'http://127.0.0.1:5173',
        'http://127.0.0.1:4173',
        'http://localhost:3000',
        'http://127.0.0.1:3000',

        // Ubuntu LAN
        'http://192.168.254.180:4173',
    ],
};

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    */

    'paths' => [
        'api/*',
        'invoke/csrf',
        'sanctum/csrf-cookie',
    ],

    'allowed_methods' => ['*'],

    'allowed_origins' => $allowedOrigins,

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,

];
