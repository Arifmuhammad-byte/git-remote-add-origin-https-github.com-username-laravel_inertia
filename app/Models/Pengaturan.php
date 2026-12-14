<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pengaturan extends Model
{
    protected $table = 'pengaturans';

    protected $fillable = [
        'nama_toko',
        'alamat_toko',
        'logo_toko',
        'telepon_toko',
    ];
}