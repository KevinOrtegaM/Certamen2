<?php

use App\Http\Controllers\ComprobanteWebController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ParticipanteWebController;
use App\Http\Controllers\PremioWebController;
use App\Http\Controllers\SorteoWebController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/login')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    Route::get('participantes', [ParticipanteWebController::class, 'index'])
        ->name('participantes.index');
    Route::post('participantes', [ParticipanteWebController::class, 'store'])
        ->name('participantes.store');
    Route::patch('participantes/{participante}/anular', [ParticipanteWebController::class, 'anular'])
        ->name('participantes.anular');

    Route::get('premios', [PremioWebController::class, 'index'])
        ->name('premios.index');
    Route::post('premios', [PremioWebController::class, 'store'])
        ->name('premios.store');
    Route::delete('premios/{premio}', [PremioWebController::class, 'destroy'])
        ->name('premios.destroy');

    Route::get('comprobantes', [ComprobanteWebController::class, 'index'])
        ->name('comprobantes.index');
    Route::post('comprobantes', [ComprobanteWebController::class, 'store'])
        ->name('comprobantes.store');
    Route::get('comprobantes/{comprobante}/descargar', [ComprobanteWebController::class, 'download'])
        ->name('comprobantes.download');
    Route::delete('comprobantes/{comprobante}', [ComprobanteWebController::class, 'destroy'])
        ->name('comprobantes.destroy');

    Route::get('sorteo', [SorteoWebController::class, 'index'])
        ->name('sorteo.index');
    Route::post('sorteo', [SorteoWebController::class, 'sortear'])
        ->name('sorteo.sortear');
});

require __DIR__.'/settings.php';
