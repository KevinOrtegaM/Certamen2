<?php

namespace App\Http\Controllers;

use App\Models\Participante;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $ventasVigentes = Participante::where('anulada', false)->count();

        return Inertia::render('dashboard', [
            'ventasVigentes' => $ventasVigentes,
            'ventasAnuladas' => Participante::where('anulada', true)->count(),
            'recaudacion' => $ventasVigentes * 2000,
        ]);
    }
}
