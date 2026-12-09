import { Head, Link, router, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type Comprobante = {
    id: number;
    nombre_original: string;
    tipo_mime: string;
    tamano: number;
    created_at: string;
};

export default function ComprobantesIndex({
    comprobantes,
}: {
    comprobantes: Comprobante[];
}) {
    const form = useForm<{ archivo: File | null }>({ archivo: null });

    function subir(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/comprobantes', {
            forceFormData: true,
            onSuccess: () => form.reset(),
        });
    }

    function eliminar(comprobante: Comprobante) {
        if (window.confirm(`¿Eliminar el comprobante "${comprobante.nombre_original}"?`)) {
            router.delete(`/comprobantes/${comprobante.id}`);
        }
    }

    return (
        <>
            <Head title="Comprobantes de pago" />
            <main className="p-6">
                <Link href="/dashboard" className="text-blue-700 hover:underline">
                    Volver al panel
                </Link>
                <h1 className="mt-6 text-3xl font-bold">Comprobantes de pago</h1>
                <p className="mt-2 text-slate-600 dark:text-neutral-300">
                    Carga archivos PDF, JPG o PNG de hasta 5 MB.
                </p>

                <form onSubmit={subir} className="mt-5 rounded-xl border bg-white p-5 text-slate-900">
                    <label htmlFor="archivo" className="block font-medium">Seleccionar comprobante</label>
                    <input
                        id="archivo"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        required
                        className="mt-2 block w-full rounded border p-2"
                        onChange={(event) => form.setData('archivo', event.target.files?.[0] ?? null)}
                    />
                    {form.errors.archivo && <p className="mt-2 text-red-600">{form.errors.archivo}</p>}
                    <button type="submit" disabled={form.processing} className="mt-4 rounded bg-blue-700 px-5 py-2 text-white hover:bg-blue-800 disabled:opacity-50">
                        {form.processing ? 'Subiendo...' : 'Subir comprobante'}
                    </button>
                </form>

                <section className="mt-7 overflow-x-auto rounded-xl border bg-white text-slate-900">
                    <table className="w-full text-left">
                        <thead className="bg-slate-100">
                            <tr>
                                <th className="p-3">Archivo</th>
                                <th className="p-3">Tipo</th>
                                <th className="p-3">Tamaño</th>
                                <th className="p-3">Fecha de carga</th>
                                <th className="p-3">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comprobantes.length === 0 ? (
                                <tr><td className="p-3" colSpan={5}>Aún no hay comprobantes cargados.</td></tr>
                            ) : comprobantes.map((comprobante) => (
                                <tr key={comprobante.id} className="border-t">
                                    <td className="p-3">{comprobante.nombre_original}</td>
                                    <td className="p-3">{comprobante.tipo_mime}</td>
                                    <td className="p-3">{(comprobante.tamano / 1024).toFixed(1)} KB</td>
                                    <td className="p-3">{new Date(comprobante.created_at).toLocaleString('es-CL')}</td>
                                    <td className="p-3">
                                        <div className="flex items-center gap-3">
                                            <a className="font-medium text-blue-700 hover:underline" href={`/comprobantes/${comprobante.id}/descargar`}>
                                                Descargar
                                            </a>
                                            <button
                                                type="button"
                                                onClick={() => eliminar(comprobante)}
                                                className="rounded bg-red-700 px-3 py-1 text-white hover:bg-red-800"
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </main>
        </>
    );
}
