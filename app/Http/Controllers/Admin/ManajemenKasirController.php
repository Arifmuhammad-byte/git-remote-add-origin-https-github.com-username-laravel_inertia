<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Pengguna;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;

class ManajemenKasirController extends Controller{

    public function index(){

    $kasir = Pengguna::where('role', 'staff')
    ->latest('id')
    ->get (['id', 'nama', 'email', 'role', 'foto', 'status', 'dibuat_pada']);

    return Inertia::render('Admin/Manajemen_Kasir', [
        'kasir' => $kasir,
    ]);

    }

    public function store(Request $request){
    $validated = $request->validate([
      'nama' => 'required|string|max:100',
      'email' => 'required|string|max:100|unique:pengguna,email',
      'password' => [ 'required',
                    'string',
                    'confirmed',
                    Password::min(8),
      ],
      'foto' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
    ]);

     // Upload foto
    $foto = null;

    if ($request->hasFile('foto')) {
        $foto = $request->file('foto')
            ->store('foto-kasir', 'public');
    }

    Pengguna::create([
        'nama' => $validated['nama'],
        'email' => $validated['email'],
        'password' => Hash::make($validated['password']),
        'role' => 'staff',
        'foto'=> $foto,
        'status' => 'aktif',
        'dibuat_pada' => now(),
    ]);

    return redirect()->route('admin.manajemen-kasir.index')
    ->with ('success', 'kasir berhasil ditambahkan!');
    }

    public function destroy($id){
    $kasir = Pengguna::where('role', 'staff')
    ->findOrFail($id);

    $kasir->delete();

     return redirect()
     ->route('admin.manajemen-kasir.index')
    ->with ('success', 'kasir berhasil dihapus!');

    }


}