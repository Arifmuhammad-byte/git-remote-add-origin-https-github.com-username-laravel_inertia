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
    Schema::create('produks', function (Blueprint $table) {
        $table->id();

        $table->foreignId('id_kategori')
            ->constrained('kategoris')
            ->restrictOnDelete();

        $table->foreignId('id_supplier')
            ->constrained('suppliers')
            ->restrictOnDelete();

        $table->string('kode_produk')->unique();
        $table->string('barcode')->nullable()->unique();
        $table->string('nama_produk');
        $table->decimal('harga_beli', 15, 2)->default(0);
        $table->decimal('harga_jual', 15, 2)->default(0);
        $table->integer('stok')->default(0);
        $table->string('satuan');
        $table->string('foto')->nullable();

        $table->timestamps();
    });
}

public function down(): void
{
    Schema::dropIfExists('produks');
}
};
