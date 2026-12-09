import { Head, Link, router, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type Premio = {
    id: number;
    nombre: string;
    descripcion: string | null;
    estado: string;
};

export default function PremiosIndex({ premios }: { premios: Premio[] }) {
    const form = useForm({
        nombre: '',
        descripcion: '',
    });

    function enviarFormulario(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        form.post('/premios', {
            onSuccess: () => form.reset(),
        });
    }

    function borrarPremio(premio: Premio) {
        if (window.confirm(`¿Eliminar el premio "${premio.nombre}"?`)) {
            router.delete(`/premios/${premio.id}`);
        }
    }

    return (
        <>
            <Head title="Premios" />

            <main className="p-6">
                <Link href="/dashboard" className="text-blue-700 hover:underline">
                    Volver al panel
                </Link>

                <h1 className="mt-6 text-3xl font-bold">Premios</h1>

                <form
                    onSubmit={enviarFormulario}
                    className="mt-5 grid gap-4 rounded-xl border bg-white p-5 text-slate-900 md:grid-cols-2"
                >
                    <div>
                        <label htmlFor="nombre">Nombre del premio</label>
                        <input
                            id="nombre"
                            className="mt-1 w-full rounded border p-2"
                            value={form.data.nombre}
                            onChange={(event) =>
                                form.setData('nombre', event.target.value)
                            }
                        />
                        {form.errors.nombre && (
                            <p className="text-red-600">{form.errors.nombre}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="descripcion">Descripción</label>
                        <input
                            id="descripcion"
                            className="mt-1 w-full rounded border p-2"
                            value={form.data.descripcion}
                            onChange={(event) =>
                                form.setData('descripcion', event.target.value)
                            }
                        />
                        {form.errors.descripcion && (
                            <p className="text-red-600">{form.errors.descripcion}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={form.processing}
                        className="rounded bg-blue-700 px-5 py-2 text-white hover:bg-blue-800 disabled:opacity-50 md:col-span-2 md:justify-self-start"
                    >
                        {form.processing ? 'Guardando...' : 'Agregar premio'}
                    </button>
                </form>

                <div className="mt-6 overflow-x-auto rounded-xl border bg-white">
                    <table className="w-full text-left text-slate-900">
                        <thead className="bg-slate-100">
                            <tr>
                                <th className="p-3">Premio</th>
                                <th className="p-3">Descripción</th>
                                <th className="p-3">Estado</th>
                                <th className="p-3">Acción</th>
                            </tr>
                        </thead>

                        <tbody>
                            {premios.length === 0 ? (
                                <tr>
                                    <td className="p-3" colSpan={4}>
                                        Aún no hay premios.
                                    </td>
                                </tr>
                            ) : (
                                premios.map((premio) => (
                                    <tr key={premio.id} className="border-t">
                                        <td className="p-3">{premio.nombre}</td>
                                        <td className="p-3">
                                            {premio.descripcion ?? 'Sin descripción'}
                                        </td>
                                        <td className="p-3">{premio.estado}</td>
                                        <td className="p-3">
                                            <button
                                                type="button"
                                                className="rounded bg-red-700 px-3 py-1 text-white hover:bg-red-800"
                                                onClick={() => borrarPremio(premio)}
                                            >
                                                Eliminar premio
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </>
    );
}
