<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Pembelian;
use Inertia\Inertia;

class RiwayatPembelianController extends Controller
{
    public function index(Request $request){

      $query = Pembelian::with([
        'supplier',
        'detailPembelians.produk.kategori',
      ]);

      //urutan dari transaksi terbaru
      $pembelians = $query
      ->latest()
      ->paginate(10)
      ->withQueryString();

      return Inertia::render('Admin/Riwayat_Pembelian', [
        'pembelians' => $pembelians,
        ]);

    }

    public function show($id){
        $pembelian = Pembelian::with([
        'supplier',
        'pengguna',
        'detailPembelians.produk.kategori',
        ])->findOrFail($id);

         return Inertia::render('Admin/Riwayat_Pembelian/Show', [
        'pembelian' => $pembelian,
        ]);
    }


}