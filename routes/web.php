<?php

use App\Http\Controllers\ClassMappingController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\SchoolClassController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\TeacherController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

// Home page - main class mapping dashboard
Route::get('/', [HomeController::class, 'index'])->name('home');

// Welcome page for unauthenticated users
Route::get('/welcome', function () {
    return Inertia::render('welcome');
})->name('welcome');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // Class mapping routes
    Route::controller(ClassMappingController::class)->prefix('class-mapping')->name('class-mapping.')->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/assign', 'store')->name('assign');
        Route::put('/auto-assign', 'update')->name('auto-assign');
        Route::delete('/remove', 'destroy')->name('remove');
    });

    // Resource routes
    Route::resource('teachers', TeacherController::class);
    Route::resource('students', StudentController::class);
    Route::resource('classes', SchoolClassController::class);
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
