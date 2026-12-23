<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Pengaturan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PengaturanTokoController extends Controller
{
    // Menampilkan data pengaturan toko
    
// Menampilkan data pengaturan toko
public function index()
{
    return Inertia::render('Admin/Pengaturan_Toko', [
        'pengaturans' => Pengaturan::latest()->first(),
    ]);
}


    // Menambahkan pengaturan toko
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_toko' => 'required|string|max:255',
            'alamat_toko' => 'required|string',
            'telepon_toko' => 'required|string|max:20',
            'logo_toko' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('logo_toko')) {
            $validated['logo_toko'] = $request
                ->file('logo_toko')
                ->store('logos', 'public');
        }

        Pengaturan::create($validated);

        return back()->with('success', 'Pengaturan toko berhasil ditambahkan.');
    }

    // Mengubah pengaturan toko
    public function update(Request $request, $id)
    {
        $pengaturan = Pengaturan::findOrFail($id);

        $validated = $request->validate([
            'nama_toko' => 'required|string|max:255',
            'alamat_toko' => 'required|string',
            'telepon_toko' => 'required|string|max:20',
            'logo_toko' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('logo_toko')) {
            if ($pengaturan->logo_toko) {
                Storage::disk('public')->delete($pengaturan->logo_toko);
            }

            $validated['logo_toko'] = $request
                ->file('logo_toko')
                ->store('logos', 'public');
        } else {
            unset($validated['logo_toko']);
        }

        $pengaturan->update($validated);

        return back()->with('success', 'Pengaturan toko berhasil diperbarui.');
    }

    // Menghapus pengaturan toko
    public function destroy($id)
    {
        $pengaturan = Pengaturan::findOrFail($id);

        if ($pengaturan->logo_toko) {
            Storage::disk('public')->delete($pengaturan->logo_toko);
        }

        $pengaturan->delete();

        return back()->with('success', 'Pengaturan toko berhasil dihapus.');
    }

   
}
