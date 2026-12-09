import { Head } from '@inertiajs/react';

export default function VerifyEmail() {
    return (
        <>
            <Head title="Verificación de correo" />
            <main className="p-6">
                <h1 className="text-2xl font-semibold">
                    La verificación de correo está desactivada para esta prueba.
                </h1>
            </main>
        </>
    );
}

VerifyEmail.layout = {
    title: 'Verificación de correo',
    description: 'La verificación de correo está desactivada.',
};
