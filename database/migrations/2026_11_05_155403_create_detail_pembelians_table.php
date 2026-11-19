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
    Schema::create('detail_pembelians', function (Blueprint $table) {
        $table->id();

        $table->foreignId('id_pembelian')
            ->constrained('pembelians')
            ->cascadeOnDelete();

        $table->foreignId('id_produk')
            ->constrained('produks')
            ->restrictOnDelete();

        $table->decimal('harga', 15, 2);
        $table->integer('jumlah');
        $table->decimal('subtotal', 15, 2);

        $table->timestamps();
    });
}

public function down(): void
{
    Schema::dropIfExists('detail_pembelians');
}
};
