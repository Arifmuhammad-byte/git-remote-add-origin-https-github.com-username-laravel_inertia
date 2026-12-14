<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('penjualans', function (Blueprint $table) {
            $table->id();

             $table->foreignId('id_pengguna')
            ->constrained('pengguna')
            ->cascadeOnDelete();

             $table->string('no_faktur')->nullable()->unique();

             $table->decimal('total_penjualan', 15, 2)->default(0);

             $table->decimal('uang_bayar', 15, 2)->default(0);

             $table->decimal('uang_kembali', 15, 2)->default(0);


            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('penjualans');
    }
};
