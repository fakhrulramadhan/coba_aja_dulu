<?php

use App\Http\Controllers\CategoriesController;
use App\Http\Controllers\LocationsController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\UserController;
use App\Models\Locations;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Route::get('/dashboard', function () {
//     return Inertia::render('Dashboard');
// })->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/dashboard', function () {
        return Inertia::render('Dashboard'); // Assuming 'Dashboard.vue' is your component
})->middleware(['auth'])->name('dashboard');

// yg login yg bisa akses
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // route crud utk modul permissions
    Route::resource('/permissions', PermissionController::class);
    // route crud utk modul role
    Route::resource('/roles', RoleController::class)->except('show');
    Route::resource('/users', UserController::class);
    Route::resource('/categories', CategoriesController::class);
    Route::resource('/locations', LocationsController::class);
    Route::resource('/tickets', TicketController::class);
    Route::resource('/reviews', ReviewController::class);
    Route::resource('/transactions', TransactionController::class);
    
});

require __DIR__.'/auth.php';
