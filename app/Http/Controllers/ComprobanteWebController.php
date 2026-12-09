<?php

namespace App\Http\Controllers;

use App\Models\Comprobante;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ComprobanteWebController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('comprobantes/index', [
            'comprobantes' => Comprobante::latest()->get([
                'id', 'nombre_original', 'tipo_mime', 'tamano', 'created_at',
            ]),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $datos = $request->validate([
            'archivo' => ['required', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:5120'],
        ]);

        $archivo = $datos['archivo'];
        $ruta = $archivo->store('comprobantes', 'local');

        Comprobante::create([
            'nombre_original' => $archivo->getClientOriginalName(),
            'ruta' => $ruta,
            'tipo_mime' => $archivo->getMimeType() ?? 'application/octet-stream',
            'tamano' => $archivo->getSize(),
        ]);

        return redirect()->route('comprobantes.index')
            ->with('success', 'Comprobante cargado correctamente.');
    }

    public function download(Comprobante $comprobante): StreamedResponse
    {
        abort_unless(Storage::disk('local')->exists($comprobante->ruta), 404);

        return Storage::disk('local')->download(
            $comprobante->ruta,
            $comprobante->nombre_original,
        );
    }

    public function destroy(Comprobante $comprobante): RedirectResponse
    {
        if (Storage::disk('local')->exists($comprobante->ruta)) {
            abort_unless(Storage::disk('local')->delete($comprobante->ruta), 500);
        }

        $comprobante->delete();

        return redirect()->route('comprobantes.index')
            ->with('success', 'Comprobante eliminado correctamente.');
    }
}
