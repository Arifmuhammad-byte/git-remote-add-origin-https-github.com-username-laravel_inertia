<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Supplier extends Model
{
    protected $table = 'suppliers';

    protected $fillable = [
        'nama_supplier',
        'telepon',
        'alamat',
    ];

    // Relasi ke produk
    public function produks()
    {
        return $this->hasMany(Produk::class, 'id_supplier');
    }

    // Relasi ke pembelian
    public function pembelians()
    {
        return $this->hasMany(Pembelian::class, 'id_supplier');
    }
}