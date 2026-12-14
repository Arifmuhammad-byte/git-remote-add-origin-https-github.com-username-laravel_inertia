<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Produk extends Model
{
    protected $table = 'produks';

    protected $fillable = [
        'id_kategori',
        'id_supplier',
        'kode_produk',
        'barcode',
        'nama_produk',
        'harga_beli',
        'harga_jual',
        'stok',
        'satuan',
        'foto',
    ];

    protected $casts = [
        'harga_beli' => 'decimal:2',
        'harga_jual' => 'decimal:2',
        'stok' => 'integer',
    ];

    // Relasi ke kategori
    public function kategori()
    {
        return $this->belongsTo(Kategori::class, 'id_kategori');
    }

    // Relasi ke supplier
    public function supplier()
    {
        return $this->belongsTo(Supplier::class, 'id_supplier');
    }

    // Relasi ke stok logs
    public function stokLogs()
    {
        return $this->hasMany(StokLog::class, 'id_produk');
    }

    // Relasi ke detail pembelian
    public function detailPembelians()
    {
        return $this->hasMany(DetailPembelian::class, 'id_produk');
    }
}