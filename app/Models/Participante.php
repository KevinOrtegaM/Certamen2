<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Participante extends Model

{

protected $table = 'participantes';

protected $fillable = [
    'nombre',
    'apellido',
    'ciudad',
    'categoria',
    'numero_rifa',
    'anulada',
];

protected $casts = [
    'anulada' => 'boolean',
];

}
