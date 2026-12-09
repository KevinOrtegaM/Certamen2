<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Participante;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ParticipanteController extends Controller
{
    public function index()
    {
        return response()->json(Participante::all());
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

        return response()->json(Participante::create($datos), 201);
    }

    public function show(Participante $participante)
    {
        return response()->json($participante);
    }

    public function update(Request $request, Participante $participante)
    {
        $datos = $request->validate([
            'nombre' => ['sometimes', 'required', 'string', 'max:100'],
            'apellido' => ['sometimes', 'required', 'string', 'max:100'],
            'ciudad' => ['sometimes', 'nullable', 'string', 'max:100'],
            'categoria' => ['sometimes', 'nullable', 'string', 'max:100'],
            'numero_rifa' => [
                'sometimes',
                'required',
                'integer',
                'min:1',
                Rule::unique('participantes', 'numero_rifa')
                    ->where(fn ($query) => $query->where('anulada', false))
                    ->ignore($participante->id),
            ],
        ]);

        $participante->update($datos);

        return response()->json($participante);
    }

    public function destroy(Participante $participante)
    {
        $participante->delete();

        return response()->noContent();
    }
}
