<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('participantes', function (Blueprint $table) {
            $table->boolean('anulada')->default(false);
        });

        DB::statement('DROP INDEX participantes_numero_rifa_unique');
        DB::statement(
            'CREATE UNIQUE INDEX participantes_numero_rifa_vigente_unique '
            .'ON participantes (numero_rifa) WHERE anulada = 0'
        );
    }

    public function down(): void
    {
        DB::statement('DROP INDEX IF EXISTS participantes_numero_rifa_vigente_unique');

        Schema::table('participantes', function (Blueprint $table) {
            $table->dropColumn('anulada');
        });

        Schema::table('participantes', function (Blueprint $table) {
            $table->unique('numero_rifa');
        });
    }
};
