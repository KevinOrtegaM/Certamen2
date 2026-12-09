import { Head, Link } from '@inertiajs/react';

export default function ParticipantesIndex() {
    return (
        <>
            <Head title="Participantes" />
            <main className="p-6">
                <Link href="/dashboard" className="text-blue-700 hover:underline">
                    ← Volver al panel
                </Link>

                <h1 className="mt-6 text-3xl font-bold">Participantes</h1>
                <p className="mt-2 text-slate-600">
                    Aquí administraremos las personas inscritas en la rifa.
                </p>
            </main>
        </>
    );
}