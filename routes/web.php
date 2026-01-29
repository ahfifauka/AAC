<?php

use App\Http\Controllers\ActionController;
use App\Http\Controllers\CategoryController;
use App\Http\Resources\ActionResource;
use App\Models\Action;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    $actions = ActionResource::collection(Action::with('category')->get());
    return Inertia::render('welcome', compact('actions'));
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');


Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('category', CategoryController::class);
    Route::resource('action', ActionController::class)
        ->except(['update']);
    Route::post('/action/{action}', [ActionController::class, 'update'])
        ->name('action.update');
});

require __DIR__ . '/settings.php';
