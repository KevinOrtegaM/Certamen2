<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Premio;
use Illuminate\Http\Request;

class PremioController extends Controller
{
    public function index()
    {
        return response()->json(Premio::all());
    }

    public function store(Request $request)
    {
        $datos = $request->validate([
            'nombre' => ['required', 'string', 'max:255'],
            'descripcion' => ['nullable', 'string'],
            'estado' => ['sometimes', 'required', 'string', 'max:50'],
        ]);

        return response()->json(Premio::create($datos), 201);
    }

    public function show(Premio $premio)
    {
        return response()->json($premio);
    }

    public function update(Request $request, Premio $premio)
    {
        $datos = $request->validate([
            'nombre' => ['sometimes', 'required', 'string', 'max:255'],
            'descripcion' => ['sometimes', 'nullable', 'string'],
            'estado' => ['sometimes', 'required', 'string', 'max:50'],
        ]);

        $premio->update($datos);

        return response()->json($premio);
    }

    public function destroy(Premio $premio)
    {
        $premio->delete();

        return response()->noContent();
    }
}