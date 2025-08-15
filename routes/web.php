<?php

use App\Http\Controllers\CourseController;
use App\Http\Controllers\CourseEnrollmentController;
use App\Http\Controllers\LearningController;
use Illuminate\Support\Facades\Route;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

// Home page - redirects to dashboard or shows welcome
Route::get('/', [LearningController::class, 'index'])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard (same as home for authenticated users)
    Route::get('dashboard', [LearningController::class, 'index'])->name('dashboard');
    
    // Course management
    Route::resource('courses', CourseController::class);
    Route::post('courses/{course}/enrollments', [CourseEnrollmentController::class, 'store'])->name('courses.enroll');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';