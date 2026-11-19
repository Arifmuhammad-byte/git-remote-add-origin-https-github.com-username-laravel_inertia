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
        Schema::create('detail_penjualans', function (Blueprint $table) {
            $table->id();

             $table->foreignId('id_penjualan')
            ->constrained('penjualans')
            ->cascadeOnDelete();
            $table->timestamps();

             $table->foreignId('id_produk')
            ->constrained('produks')
            ->cascadeOnDelete();

            $table->decimal('harga', 15, 2)->default(0);

            $table->integer('jumlah')->default(0);

             $table->decimal('subtotal', 15, 2)->default(0);



        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('detail_penjualans');
    }
};
