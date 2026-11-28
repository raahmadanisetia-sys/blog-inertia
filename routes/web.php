<?php

use App\Http\Controllers\PostController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// 1. Halaman Utama (Landing Page)
Route::get('/', function () {
    return Inertia::render('Post/Home');
});

// 2. Resource Posts (Kelola Menu Minuman)
Route::middleware('auth')->group(function () {
    Route::resource('posts', PostController::class)->except(['show']);
});

// 3. Dashboard (dengan Autentikasi)
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// 4. Group Profile (dengan Autentikasi)
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';