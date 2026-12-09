import { Form, Head, Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { store } from '@/routes/login';
import { register } from '@/routes';

export default function Welcome({
    captchaQuestion,
}: {
    captchaQuestion: string;
}) {
    return (
        <>
            <Head title="Iniciar sesión | Rifa" />

            <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5 py-10 text-slate-900">
                <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/10">
                    <div className="mb-7 text-center">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
                            R
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
                            Rifa
                        </p>
                        <h1 className="mt-2 text-2xl font-bold">Iniciar sesión</h1>
                        <p className="mt-2 text-sm text-slate-500">
                            Ingresa para administrar la rifa y sus participantes.
                        </p>
                    </div>

                    <Form
                        {...store.form()}
                        resetOnSuccess={['password']}
                        className="space-y-5"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div>
                                    <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                                        Correo electrónico
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        autoFocus
                                        autoComplete="email"
                                        placeholder="nombre@correo.com"
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    />
                                    <InputError message={errors.email} />
                                </div>

                                <div>
                                    <label htmlFor="password" className="mb-2 block text-sm font-semibold">
                                        Contraseña
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        name="password"
                                        required
                                        autoComplete="current-password"
                                        placeholder="Escribe tu contraseña"
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    />
                                    <InputError message={errors.password} />
                                </div>

                                <div>
                                    <label htmlFor="captcha_answer" className="mb-2 block text-sm font-semibold">
                                        CAPTCHA: {captchaQuestion}
                                    </label>
                                    <input
                                        id="captcha_answer"
                                        type="number"
                                        name="captcha_answer"
                                        required
                                        autoComplete="off"
                                        placeholder="Escribe el resultado"
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                    />
                                    <InputError message={errors.captcha_answer} />
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60"
                                >
                                    {processing ? 'Ingresando…' : 'Ingresar'}
                                </button>
                            </>
                        )}
                    </Form>

                    <p className="mt-6 text-center text-sm text-slate-600">
                        ¿Aún no tienes una cuenta?{' '}
                        <Link href={register()} className="font-semibold text-blue-700 hover:underline">
                            Regístrate
                        </Link>
                    </p>

                    <p className="mt-7 border-t border-slate-100 pt-5 text-center text-xs text-slate-400">
                        Acceso protegido por Laravel
                    </p>
                </section>
            </main>
        </>
    );
}

