<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/invoke/csrf', function (Request $request) {
    return response()->json([
        'csrf_token' => $request->session()->token(),
    ]);
});
