<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DetailPembelian extends Model
{
    protected $table = 'detail_pembelians';

    protected $fillable = [
        'id_pembelian',
        'id_produk',
        'harga',
        'jumlah',
        'subtotal',
    ];

    protected $casts = [
        'harga' => 'decimal:2',
        'jumlah' => 'integer',
        'subtotal' => 'decimal:2',
    ];

    // Relasi ke pembelian
    public function pembelian()
    {
        return $this->belongsTo(
            Pembelian::class,
            'id_pembelian'
        );
    }

    // Relasi ke produk
    public function produk()
    {
        return $this->belongsTo(
            Produk::class,
            'id_produk'
        );
    }
}