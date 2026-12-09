<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Premio extends Model
{
protected $table = 'premios';
//$table deja explícitos los nombres de las tablas y $fillable permite que Laravel asigne esos campos al guardar datos
protected $fillable = [
    'nombre',
    'descripcion',
    'estado',
];
}
