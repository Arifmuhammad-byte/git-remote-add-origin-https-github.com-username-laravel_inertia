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
    Schema::create('pembelians', function (Blueprint $table) {
        $table->id();

        $table->string('no_faktur')->unique();

        $table->foreignId('id_supplier')
            ->constrained('suppliers')
            ->restrictOnDelete();

         $table->foreignId('id_pengguna')
            ->constrained('pengguna')
            ->restrictOnDelete();


        $table->decimal('total_pembelian', 15, 2)->default(0);

        $table->timestamps();
    });
}

public function down(): void
{
    Schema::dropIfExists('pembelians');
}
};
