<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pembelian extends Model
{
    protected $table = 'pembelians';

    protected $fillable = [
        'no_faktur',
        'id_supplier',
        'id_pengguna',
        'total_pembelian',
    ];

    protected $casts = [
        'total_pembelian' => 'decimal:2',
    ];

    // Relasi ke supplier
    public function supplier()
    {
        return $this->belongsTo(Supplier::class, 'id_supplier');
    }

    // Relasi ke pengguna
    public function pengguna()
    {
        return $this->belongsTo(Pengguna::class, 'id_pengguna');
    }

    // Relasi ke detail pembelian
    public function detailPembelians()
    {
        return $this->hasMany(
            DetailPembelian::class,
            'id_pembelian'
        );
    }
}