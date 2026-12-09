<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Comprobante extends Model
{
    protected $fillable = [
        'nombre_original',
        'ruta',
        'tipo_mime',
        'tamano',
    ];
}
