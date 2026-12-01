<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DestinationController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\TourPackageController;
use Illuminate\Support\Facades\Route;

// Authentication
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// Public destinations (bisa diakses tanpa login)
Route::get('/destinations', [DestinationController::class, 'index']);
Route::get('/destinations/{slug}', [DestinationController::class, 'show']);

// Public tour packages (bisa diakses tanpa login)
Route::get('/tour-packages', [TourPackageController::class, 'index']);
Route::get('/tour-packages/{slug}', [TourPackageController::class, 'show']);

Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/profile', [ProfileController::class, 'show']);
});

// Admin-only routes (wajib login Sanctum + role admin)
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    // Destinations
    Route::post('/destinations', [DestinationController::class, 'store']);
    Route::match(['put', 'patch'], '/destinations/{id}', [DestinationController::class, 'update']);
    Route::delete('/destinations/{id}', [DestinationController::class, 'destroy']);

    // Tour Packages
    Route::post('/tour-packages', [TourPackageController::class, 'store']);
    Route::match(['put', 'patch'], '/tour-packages/{id}', [TourPackageController::class, 'update']);
    Route::delete('/tour-packages/{id}', [TourPackageController::class, 'destroy']);
});
