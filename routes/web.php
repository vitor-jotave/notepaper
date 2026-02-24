<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return redirect()->route('notes.index');
})->name('home');

Route::resource('notes', \App\Http\Controllers\NoteController::class)
    ->middleware(['auth', 'verified']);

require __DIR__.'/settings.php';
