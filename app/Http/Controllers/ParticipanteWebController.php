<?php

namespace App\Http\Controllers;

use App\Models\Participante;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ParticipanteWebController extends Controller
{
    public function index(Request $request): Response
    {
        $filtros = $request->only(['busqueda', 'ciudad', 'categoria']);

        $participantes = Participante::query()
            ->when($filtros['busqueda'] ?? null, function ($query, $busqueda) {
                $query->where(function ($query) use ($busqueda) {
                    $query->where('nombre', 'like', "%{$busqueda}%")
                        ->orWhere('apellido', 'like', "%{$busqueda}%");

                    if (is_numeric($busqueda)) {
                        $query->orWhere('numero_rifa', (int) $busqueda);
                    }
                });
            })
            ->when($filtros['ciudad'] ?? null, fn ($query, $ciudad) =>
                $query->where('ciudad', 'like', "%{$ciudad}%"))
            ->when($filtros['categoria'] ?? null, fn ($query, $categoria) =>
                $query->where('categoria', 'like', "%{$categoria}%"))
            ->orderBy('id')
            ->get();

        return Inertia::render('participantes/index', [
            'participantes' => $participantes,
            'filtros' => $filtros,
        ]);
    }

    public function store(Request $request)
    {
        $datos = $request->validate([
            'nombre' => ['required', 'string', 'max:100'],
            'apellido' => ['required', 'string', 'max:100'],
            'ciudad' => ['nullable', 'string', 'max:100'],
            'categoria' => ['nullable', 'string', 'max:100'],
            'numero_rifa' => [
                'required',
                'integer',
                'min:1',
                Rule::unique('participantes', 'numero_rifa')
                    ->where(fn ($query) => $query->where('anulada', false)),
            ],
        ]);

        Participante::create($datos);

        return redirect('/participantes')
            ->with('success', 'Participante agregado correctamente.');
    }
    public function anular(Participante $participante)
    {
        if (! $participante->anulada) {
            $participante->update(['anulada' => true]);
        }

        return redirect('/participantes')
            ->with('success', 'Venta anulada. El número quedó disponible.');
    }
}
