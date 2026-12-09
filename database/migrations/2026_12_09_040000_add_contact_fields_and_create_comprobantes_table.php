<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('participantes', function (Blueprint $table) {
            $table->string('ciudad', 100)->nullable();
            $table->string('categoria', 100)->nullable();
        });

        Schema::create('comprobantes', function (Blueprint $table) {
            $table->id();
            $table->string('nombre_original');
            $table->string('ruta');
            $table->string('tipo_mime', 100);
            $table->unsignedBigInteger('tamano');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('comprobantes');

        Schema::table('participantes', function (Blueprint $table) {
            $table->dropColumn(['ciudad', 'categoria']);
        });
    }
};
