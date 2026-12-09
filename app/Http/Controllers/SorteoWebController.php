<?php

namespace App\Http\Controllers;

use App\Models\Participante;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class SorteoWebController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('sorteo/index', [
            'numeros' => Participante::where('anulada', false)
                ->orderBy('numero_rifa')
                ->get(['id', 'nombre', 'apellido', 'numero_rifa']),
            'ganador' => session('ganador'),
        ]);
    }

    public function sortear(): RedirectResponse
    {
        $ganador = DB::transaction(function () {
            $participantes = Participante::where('anulada', false)->get();

            if ($participantes->isEmpty()) {
                return null;
            }

            $indice = random_int(0, $participantes->count() - 1);
            $participante = $participantes->values()->get($indice);

            $resultado = [
                'nombre' => $participante->nombre,
                'apellido' => $participante->apellido,
                'numero_rifa' => $participante->numero_rifa,
            ];

            // El sorteo inicia una nueva rifa: elimina participantes vigentes y anulados.
            Participante::query()->delete();

            return $resultado;
        });

        if ($ganador === null) {
            return redirect('/sorteo')->withErrors([
                'sorteo' => 'No hay números vigentes para sortear.',
            ]);
        }

        return redirect('/sorteo')->with('ganador', $ganador);
    }
}
