import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';

type Participante = {
    id: number;
    nombre: string;
    apellido: string;
    ciudad: string | null;
    categoria: string | null;
    numero_rifa: number;
    anulada: boolean;
};

type Filtros = {
    busqueda?: string;
    ciudad?: string;
    categoria?: string;
};

export default function ParticipantesIndex({
    participantes,
    filtros,
}: {
    participantes: Participante[];
    filtros: Filtros;
}) {
    const form = useForm({
        nombre: '',
        apellido: '',
        ciudad: '',
        categoria: '',
        numero_rifa: '',
    });
    const [busqueda, setBusqueda] = useState(filtros.busqueda ?? '');
    const [ciudad, setCiudad] = useState(filtros.ciudad ?? '');
    const [categoria, setCategoria] = useState(filtros.categoria ?? '');

    function enviarFormulario(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/participantes', { onSuccess: () => form.reset() });
    }

    function buscar(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        router.get('/participantes', { busqueda, ciudad, categoria }, {
            preserveState: true,
            replace: true,
        });
    }

    function limpiarBusqueda() {
        setBusqueda('');
        setCiudad('');
        setCategoria('');
        router.get('/participantes');
    }

    function anularVenta(participante: Participante) {
        const confirmar = window.confirm(
            `¿Eliminar la venta del número ${participante.numero_rifa}? Se conservará como anulada y el número quedará disponible para venderse otra vez.`,
        );

        if (confirmar) router.patch(`/participantes/${participante.id}/anular`);
    }

    return (
        <>
            <Head title="Participantes" />

            <main className="p-6">
                <Link href="/dashboard" className="text-blue-700 hover:underline">
                    Volver al panel
                </Link>
                <h1 className="mt-6 text-3xl font-bold">Participantes y ventas</h1>
                <p className="mt-2 text-slate-600 dark:text-neutral-300">
                    Cada registro corresponde a un número de rifa y cuesta <strong>$2.000 CLP</strong>.
                    Puedes repetir nombres, pero cada número vigente debe ser único.
                </p>

                <form onSubmit={enviarFormulario} className="mt-5 grid gap-4 rounded-xl border bg-white p-5 text-slate-900 md:grid-cols-2 xl:grid-cols-5">
                    <div>
                        <label htmlFor="nombre">Nombre</label>
                        <input id="nombre" required className="mt-1 w-full rounded border p-2" value={form.data.nombre} onChange={(event) => form.setData('nombre', event.target.value)} />
                        {form.errors.nombre && <p className="text-red-600">{form.errors.nombre}</p>}
                    </div>
                    <div>
                        <label htmlFor="apellido">Apellido</label>
                        <input id="apellido" required className="mt-1 w-full rounded border p-2" value={form.data.apellido} onChange={(event) => form.setData('apellido', event.target.value)} />
                        {form.errors.apellido && <p className="text-red-600">{form.errors.apellido}</p>}
                    </div>
                    <div>
                        <label htmlFor="ciudad">Ciudad (opcional)</label>
                        <input id="ciudad" className="mt-1 w-full rounded border p-2" value={form.data.ciudad} onChange={(event) => form.setData('ciudad', event.target.value)} />
                        {form.errors.ciudad && <p className="text-red-600">{form.errors.ciudad}</p>}
                    </div>
                    <div>
                        <label htmlFor="categoria">Grupo o categoría (opcional)</label>
                        <input id="categoria" className="mt-1 w-full rounded border p-2" value={form.data.categoria} onChange={(event) => form.setData('categoria', event.target.value)} />
                        {form.errors.categoria && <p className="text-red-600">{form.errors.categoria}</p>}
                    </div>
                    <div>
                        <label htmlFor="numero_rifa">Número de rifa</label>
                        <input id="numero_rifa" type="number" min="1" required className="mt-1 w-full rounded border p-2" value={form.data.numero_rifa} onChange={(event) => form.setData('numero_rifa', event.target.value)} />
                        {form.errors.numero_rifa && <p className="text-red-600">{form.errors.numero_rifa}</p>}
                    </div>
                    <button type="submit" disabled={form.processing} className="rounded bg-blue-700 px-5 py-2 text-white hover:bg-blue-800 disabled:opacity-50 md:col-span-2 xl:col-span-5 xl:justify-self-start">
                        {form.processing ? 'Guardando...' : 'Registrar venta'}
                    </button>
                </form>

                <form onSubmit={buscar} className="mt-6 grid gap-3 rounded-xl border bg-white p-4 text-slate-900 md:grid-cols-4">
                    <div>
                        <label htmlFor="busqueda">Nombre, apellido o número</label>
                        <input id="busqueda" className="mt-1 w-full rounded border p-2" value={busqueda} onChange={(event) => setBusqueda(event.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="filtro-ciudad">Ciudad</label>
                        <input id="filtro-ciudad" className="mt-1 w-full rounded border p-2" value={ciudad} onChange={(event) => setCiudad(event.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="filtro-categoria">Grupo o categoría</label>
                        <input id="filtro-categoria" className="mt-1 w-full rounded border p-2" value={categoria} onChange={(event) => setCategoria(event.target.value)} />
                    </div>
                    <div className="flex items-end gap-2">
                        <button type="submit" className="rounded bg-slate-800 px-4 py-2 text-white hover:bg-slate-700">Buscar</button>
                        <button type="button" onClick={limpiarBusqueda} className="rounded border px-4 py-2 hover:bg-slate-100">Limpiar</button>
                    </div>
                </form>

                <div className="mt-6 overflow-x-auto rounded-xl border bg-white">
                    <table className="w-full text-left text-slate-900">
                        <thead className="bg-slate-100">
                            <tr>
                                <th className="p-3">Nombre</th>
                                <th className="p-3">Apellido</th>
                                <th className="p-3">Ciudad</th>
                                <th className="p-3">Grupo</th>
                                <th className="p-3">Número</th>
                                <th className="p-3">Estado</th>
                                <th className="p-3">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {participantes.length === 0 ? (
                                <tr><td className="p-3" colSpan={7}>No se encontraron participantes.</td></tr>
                            ) : participantes.map((participante) => (
                                <tr key={participante.id} className="border-t">
                                    <td className="p-3">{participante.nombre}</td>
                                    <td className="p-3">{participante.apellido}</td>
                                    <td className="p-3">{participante.ciudad || '—'}</td>
                                    <td className="p-3">{participante.categoria || '—'}</td>
                                    <td className="p-3">{participante.numero_rifa}</td>
                                    <td className="p-3">{participante.anulada ? 'Anulada' : 'Vigente'}</td>
                                    <td className="p-3">
                                        {!participante.anulada && (
                                            <button type="button" className="rounded bg-red-700 px-3 py-1 text-white hover:bg-red-800" onClick={() => anularVenta(participante)}>
                                                Eliminar venta
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </>
    );
}
