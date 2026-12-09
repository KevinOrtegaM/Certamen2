<?php

namespace App\Http\Controllers;

use App\Models\Premio;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PremioWebController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('premios/index', [
            'premios' => Premio::orderBy('id')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $datos = $request->validate([
            'nombre' => ['required', 'string', 'max:150'],
            'descripcion' => ['nullable', 'string'],
        ]);

        Premio::create([
            ...$datos,
            'estado' => 'Disponible',
        ]);

        return redirect('/premios');
    }

    public function destroy(Premio $premio)
    {
        $premio->delete();

        return redirect('/premios');
    }
}
