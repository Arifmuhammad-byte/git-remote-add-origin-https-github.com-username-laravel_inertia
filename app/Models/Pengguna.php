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
        'foto',
        'status',
        'dibuat_pada',
        'diupdate_pada',
    ];

    protected $hidden = [
        'password',
    ];


     public function pembelians()
    {
        return $this->hasMany(Pembelian::class, 'id_pengguna');
    }
}