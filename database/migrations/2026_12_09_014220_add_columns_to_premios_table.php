<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('premios', function (Blueprint $table) {
            $table->string('nombre', 150);
            $table->text('descripcion')->nullable();
            $table->string('estado', 30)->default('Disponible');
        });
    }

    public function down(): void
    {
        Schema::table('premios', function (Blueprint $table) {
            $table->dropColumn(['nombre', 'descripcion', 'estado']);
        });
    }
};