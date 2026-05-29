<?php

use App\Http\Controllers\Admin\BackgroundController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\GuestController;
use App\Http\Controllers\Admin\HotelSettingController;
use App\Http\Controllers\Admin\MenuCategoryController;
use App\Http\Controllers\Admin\MenuItemController;
use App\Http\Controllers\Admin\OrderController;
use App\Http\Controllers\Admin\RoomController;
use App\Http\Controllers\Admin\ServiceCategoryController;
use App\Http\Controllers\Admin\ServiceController;
use App\Http\Controllers\Admin\ServiceReservationController;
use App\Http\Controllers\Admin\TvDeviceController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => redirect()->route('admin.dashboard'));

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware('auth')->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', DashboardController::class)->name('dashboard');

    Route::resource('rooms', RoomController::class)->except('show');

    Route::post('tv-devices/{tvDevice}/regenerate-token', [TvDeviceController::class, 'regenerateToken'])
        ->name('tv-devices.regenerate-token');
    Route::resource('tv-devices', TvDeviceController::class)->except('show');

    Route::resource('guests', GuestController::class);

    Route::resource('service-categories', ServiceCategoryController::class)->except('show');
    Route::resource('services', ServiceController::class)->except('show');
    Route::resource('service-reservations', ServiceReservationController::class)->except('show');

    Route::resource('menu-categories', MenuCategoryController::class)->except('show');
    Route::resource('menu-items', MenuItemController::class)->except('show');

    Route::get('orders', [OrderController::class, 'index'])->name('orders.index');
    Route::get('orders/{order}', [OrderController::class, 'show'])->name('orders.show');
    Route::patch('orders/{order}', [OrderController::class, 'update'])->name('orders.update');
    Route::delete('orders/{order}', [OrderController::class, 'destroy'])->name('orders.destroy');

    Route::get('backgrounds', [BackgroundController::class, 'index'])->name('backgrounds.index');
    Route::post('backgrounds', [BackgroundController::class, 'store'])->name('backgrounds.store');
    Route::patch('backgrounds/{background}', [BackgroundController::class, 'update'])->name('backgrounds.update');
    Route::delete('backgrounds/{background}', [BackgroundController::class, 'destroy'])->name('backgrounds.destroy');

    Route::get('settings', [HotelSettingController::class, 'edit'])->name('settings.edit');
    Route::post('settings', [HotelSettingController::class, 'update'])->name('settings.update');
});

require __DIR__.'/auth.php';
