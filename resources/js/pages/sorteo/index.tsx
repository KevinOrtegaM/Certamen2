import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

type NumeroParticipante = {
    id: number;
    nombre: string;
    apellido: string;
    numero_rifa: number;
};

type Ganador = {
    nombre: string;
    apellido: string;
    numero_rifa: number;
};

type Props = {
    numeros: NumeroParticipante[];
    ganador: Ganador | null;
};

export default function SorteoIndex({ numeros, ganador }: Props) {
    const [girando, setGirando] = useState(false);
    const [numeroEnPantalla, setNumeroEnPantalla] = useState<number | null>(null);

    function iniciarSorteo() {
        if (girando || numeros.length === 0) return;

        const confirmar = window.confirm(
            'Al finalizar el sorteo se eliminarán todos los participantes, incluidas las ventas anuladas. Los premios se conservarán. ¿Continuar?',
        );

        if (!confirmar) return;

        setGirando(true);
        let vueltas = 0;

        const intervalo = window.setInterval(() => {
            const indice = Math.floor(Math.random() * numeros.length);
            setNumeroEnPantalla(numeros[indice].numero_rifa);
            vueltas += 1;

            if (vueltas >= 30) {
                window.clearInterval(intervalo);
                router.post('/sorteo', {}, {
                    onFinish: () => setGirando(false),
                });
            }
        }, 100);
    }

    return (
        <>
            <Head title="Ruleta de sorteo" />

            <main className="p-6">
                <Link href="/dashboard" className="text-blue-700 hover:underline">
                    Volver al panel
                </Link>

                <h1 className="mt-6 text-3xl font-bold">Ruleta de sorteo</h1>
                <p className="mt-2 text-slate-600 dark:text-neutral-300">
                    Participan únicamente los números de ventas vigentes.
                </p>

                <section className="mt-8 rounded-2xl border bg-white p-6 text-center text-slate-900 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-white">
                    {(!ganador || girando) && (
                        <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full border-8 border-blue-600 bg-slate-50 text-5xl font-bold text-slate-900 shadow-inner">
                            <span className={girando ? 'animate-pulse' : ''}>
                                {numeroEnPantalla ?? '—'}
                            </span>
                        </div>
                    )}

                    {girando && (
                        <p className="mt-5 font-medium text-blue-700">
                            Girando la ruleta...
                        </p>
                    )}

                    {ganador && !girando && (
                        <div className="mt-6 rounded-xl bg-emerald-50 p-5 text-emerald-900">
                            <h2 className="text-xl font-bold">¡Tenemos ganador!</h2>
                            <p className="mt-2 text-3xl font-extrabold sm:text-4xl">
                                {ganador.nombre} {ganador.apellido}
                            </p>
                            <p className="mt-2 text-sm font-medium">
                                Número {ganador.numero_rifa}
                            </p>
                        </div>
                    )}

                    {!ganador && numeros.length === 0 && !girando && (
                        <p className="mt-5 text-slate-600 dark:text-neutral-300">
                            No hay números vigentes para sortear.
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={iniciarSorteo}
                        disabled={girando || numeros.length === 0}
                        className="mt-6 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {girando ? 'Sorteando...' : 'Iniciar sorteo'}
                    </button>
                </section>

                <section className="mt-8">
                    <h2 className="text-xl font-semibold">Números participantes ({numeros.length})</h2>
                    {numeros.length > 0 ? (
                        <div className="mt-4 flex flex-wrap gap-2">
                            {numeros.map((participante) => (
                                <span
                                    key={participante.id}
                                    className="rounded-full bg-blue-100 px-3 py-1 font-semibold text-blue-900"
                                    title={`${participante.nombre} ${participante.apellido}`}
                                >
                                    {participante.numero_rifa}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p className="mt-2 text-slate-600 dark:text-neutral-300">
                            Registra nuevas ventas para preparar otra rifa.
                        </p>
                    )}
                </section>
            </main>
        </>
    );
}
