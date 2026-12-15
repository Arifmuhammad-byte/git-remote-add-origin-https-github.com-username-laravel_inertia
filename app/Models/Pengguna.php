<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;

class Pengguna extends Authenticatable
{
    protected $table = 'pengguna';

    public $timestamps = false;


    protected $fillable = [
        'nama',
        'email',
        'password',
        'role',
    ];

    protected $hidden = [
        'password',
    ];


     public function pembelians()
    {
        return $this->hasMany(Pembelian::class, 'id_pengguna');
    }
}