<?php

use App\Http\Controllers\ComplaintController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware(['auth', 'verified'])->group(function () {
    // complaints
    Route::get('/complaints', [ComplaintController::class, 'index']); // list semua keluhan
    Route::get('/complaints/create', [ComplaintController::class, 'create'])->name('complaint.create'); // buat keluhan baru
    Route::post('/complaints/create', [ComplaintController::class, 'store'])->name('complaint.store'); // buat keluhan baru
    Route::get('/complaints/:id', [ComplaintController::class, 'show']); // detail keluhan
    Route::put('/complaints/:id', [ComplaintController::class, 'update']); // update status (open -> closed)
    Route::delete('/complaints/:id', [ComplaintController::class, 'destroy']); // hapus keluhan

    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
