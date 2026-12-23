<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TodoController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Admin\ManajemenProdukController;
use App\Http\Controllers\Admin\PengaturanTokoController;
use App\Http\Controllers\Admin\PembelianController;
use App\Http\Controllers\Admin\RiwayatPembelianController;
use App\Http\Controllers\Admin\ManajemenKasirController;
use Inertia\Inertia;

// AUTH
Route::get('/', [AuthController::class, 'loginPage'])->name('login');

Route::post('/login', [AuthController::class, 'login'])
    ->name('login.process');

Route::post('/logout', [AuthController::class, 'logout'])
    ->name('logout');

// ADMIN
Route::prefix('admin')
    ->name('admin.')
    ->middleware('auth:pengguna')
    ->group(function ()   {

//management produk route
Route::get('manajemen-produk', [ManajemenProdukController::class, 'index'])->name('manajemen-produk');
Route::post('/manajemen-produk', [ManajemenProdukController::class, 'store'])->name('produk.store');
Route::put('/manajemen-produk/{id}', [ManajemenProdukController::class, 'update'])->name('manajemen-produk.update');
Route::delete('/manajemen-produk/{id}', [ManajemenProdukController::class, 'destroy'])->name('produk.destroy');

//section kategoori
Route::get('/kategori', [ManajemenProdukController::class, 'indexKategori'])->name('kategori.index');
Route::post('/kategori', [ManajemenProdukController::class, 'storeKategori'])->name('kategori.store');
Route::get('/kategori/{id}', [ManajemenProdukController::class, 'showKategori'])->name('kategori.show');
Route::put('/kategori/{id}', [ManajemenProdukController::class, 'updateKategori']) ->name('kategori.update');
Route::delete('/kategori/{id}', [ManajemenProdukController::class, 'destroyKategori'])->name('kategori.destroy');


//pengaturan toko route
Route::get('/pengaturan-toko', [PengaturanTokoController::class, 'index' ])->name('pengaturan-toko');
Route::post('/pengaturan-toko', [   PengaturanTokoController::class, 'store'  ])->name('pengaturan-toko.store');
Route::put('/pengaturan-toko/{id}', [ PengaturanTokoController::class, 'update' ])->name('pengaturan-toko.update');
Route::delete('/pengaturan-toko/{id}', [  PengaturanTokoController::class, 'destroy' ])->name('pengaturan-toko.destroy');

//pembelian route
Route::get('/pembelian', [PembelianController::class, 'index'])->name('pembelian.index');
Route::post('/pembelian', [PembelianController::class, 'store']) ->name('pembelian.store');

//riwayat pembelian route
Route::get('/riwayat-pembelian', [RiwayatPembelianController::class, 'index'])->name('riwayat-pembelian.index');
Route::get('/riwayat-pembelian/{id}', [ RiwayatPembelianController::class, 'show' ])->name('riwayat-pembelian.show');

//Manajemen kasir
Route::get('manajemen-kasir', [ManajemenKasirController::class, 'index'])->name('manajemen-kasir.index');
Route::post('/manajemen-kasir', [ManajemenKasirController::class, 'store'])->name('manajemen-kasir.store');
Route::delete('/manajemen-kasir/{id}', [ManajemenKasirController::class, 'destroy'])->name('manajemen-kasir.destroy');

});

// TODOS
Route::get('/todos', [TodoController::class, 'index']);
Route::post('/todos', [TodoController::class, 'store']);


