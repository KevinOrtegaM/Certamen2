import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';

type DashboardProps = {
    ventasVigentes: number;
    ventasAnuladas: number;
    recaudacion: number;
};

export default function Dashboard({
    ventasVigentes,
    ventasAnuladas,
    recaudacion,
}: DashboardProps) {
    return (
        <>
            <Head title="Panel de la rifa" />

            <main className="min-h-full bg-slate-50 p-6 dark:bg-neutral-950 sm:p-10">
                <div className="mx-auto max-w-6xl">
                    <header className="mb-8">
                        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
                            Administración
                        </p>
                        <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
                            Panel de la rifa
                        </h1>
                        <p className="mt-2 text-slate-600 dark:text-neutral-300">
                            Gestiona los participantes y premios de tu rifa.
                        </p>
                    </header>

                    <section className="mb-8 grid gap-4 md:grid-cols-3">
                        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                            <p className="text-sm text-slate-600 dark:text-neutral-300">Dinero recaudado</p>
                            <p className="mt-2 text-3xl font-bold text-emerald-700">
                                ${new Intl.NumberFormat('es-CL').format(recaudacion)} CLP
                            </p>
                            <p className="mt-2 text-sm text-slate-500 dark:text-neutral-400">
                                Se descuentan las ventas anuladas.
                            </p>
                        </article>

                        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                            <p className="text-sm text-slate-600 dark:text-neutral-300">Inscripciones vigentes</p>
                            <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{ventasVigentes}</p>
                            <p className="mt-2 text-sm text-slate-500 dark:text-neutral-400">$2.000 CLP por número.</p>
                        </article>

                        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                            <p className="text-sm text-slate-600 dark:text-neutral-300">Ventas anuladas</p>
                            <p className="mt-2 text-3xl font-bold text-red-700">{ventasAnuladas}</p>
                            <p className="mt-2 text-sm text-slate-500 dark:text-neutral-400">Sus números están disponibles.</p>
                        </article>
                    </section>

                    <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                        <Link
                            href="/participantes"
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
                        >
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                                Participantes
                            </h2>
                            <p className="mt-2 text-slate-600 dark:text-neutral-300">
                                Revisa las inscripciones y anula ventas cuando corresponda.
                            </p>
                            <span className="mt-5 inline-block font-medium text-blue-700">
                                Administrar ventas →
                            </span>
                        </Link>

                        <Link
                            href="/premios"
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
                        >
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                                Premios
                            </h2>
                            <p className="mt-2 text-slate-600 dark:text-neutral-300">
                                Organiza los premios y consulta su estado.
                            </p>
                            <span className="mt-5 inline-block font-medium text-blue-700">
                                Abrir premios →
                            </span>
                        </Link>

                        <Link
                            href="/sorteo"
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-amber-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
                        >
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                                Ruleta de sorteo
                            </h2>
                            <p className="mt-2 text-slate-600 dark:text-neutral-300">
                                Sortear entre los números vigentes y comenzar una nueva rifa.
                            </p>
                            <span className="mt-5 inline-block font-medium text-amber-700">
                                Abrir ruleta →
                            </span>
                        </Link>

                        <Link
                            href="/comprobantes"
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-emerald-400 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
                        >
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                                Comprobantes
                            </h2>
                            <p className="mt-2 text-slate-600 dark:text-neutral-300">
                                Guarda y consulta los respaldos de pago.
                            </p>
                            <span className="mt-5 inline-block font-medium text-emerald-700">
                                Ver comprobantes →
                            </span>
                        </Link>
                    </section>
                </div>
            </main>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Panel de la rifa',
            href: dashboard(),
        },
    ],
};
