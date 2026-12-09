<?php

namespace App\Actions\Fortify;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class ValidateLoginCaptcha
{
    public function __invoke(Request $request, Closure $next)
    {
        $respuestaEsperada = (string) $request->session()->pull(
            'login_captcha_answer',
            '',
        );

        $respuestaIngresada = trim(
            (string) $request->input('captcha_answer', ''),
        );

        if (
            $respuestaEsperada === ''
            || ! hash_equals($respuestaEsperada, $respuestaIngresada)
        ) {
            throw ValidationException::withMessages([
                'captcha_answer' => 'La respuesta del CAPTCHA es incorrecta.',
            ]);
        }

        return $next($request);
    }
}