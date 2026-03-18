<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PaymentController;

Route::post('/orders', [OrderController::class, 'store']);
Route::post('/payment', [PaymentController::class, 'confirmPayment']);