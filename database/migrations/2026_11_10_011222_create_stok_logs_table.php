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
        Schema::create('stok_logs', function (Blueprint $table) {
            $table->id();

             $table->foreignId('id_produk')
            ->constrained('produks')
            ->cascadeOnDelete();

            $table->enum('tipe', ['xxx', 'yyy']);

            $table->integer('jumlah')->default(0);

            $table->text('keterangan')->nullable();
        
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('stok_logs');
    }
};
