<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use App\Models\Produk;
use App\Models\Kategori;
use App\Models\Supplier;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ManajemenProdukController extends Controller
{
   private function checkAdmin()
{
    if (!Auth::guard('pengguna')->check()) {
        return redirect()->route('login');
    }

    if (Auth::guard('pengguna')->user()->role !== 'admin') {
        abort(403, 'Anda tidak memiliki akses sebagai admin.');
    }

    return null;
}

    // Menampilkan produk
    public function index(Request $request)
    {
    if ($response = $this->checkAdmin()) {
        return $response;
    }

    $search = $request->input('search');
    $idKategori = $request->id_kategori;


    
    $produks = Produk::with(['kategori', 'supplier'])
     // filter kategori
    ->when($idKategori, function ($query, $idKategori) {
        $query->where('id_kategori', $idKategori);
    })  
    //pencarian produk
        ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('nama_produk', 'like', "%{$search}%")
                    ->orWhere('kode_produk', 'like', "%{$search}%")
                    ->orWhere('barcode', 'like', "%{$search}%")
                    ->orWhereHas('kategori', function ($kategori) use ($search) {
                        $kategori->where('nama_kategori', 'like', "%{$search}%");
                    })
                    ->orWhereHas('supplier', function ($supplier) use ($search) {
                        $supplier->where('nama_supplier', 'like', "%{$search}%");
                    });
            });
        })
        ->latest()
        ->paginate(10)
        ->withQueryString();

    return Inertia::render('Admin/Manajemen_Produk', [
        'produks' => $produks,
         'kategoris' => Kategori::all(),
         'suppliers' => Supplier::orderBy('nama_supplier')->get(),
         'filters' => [
            'search' => $search,
              'id_kategori' => $request->id_kategori,
        ],
       ]);
     }

    // Menambahkan produk
    public function store(Request $request)
    {
        if ($response = $this->checkAdmin()) {
            return $response;
        }

        $validated = $request->validate([
            'id_kategori' => 'required|exists:kategoris,id',
            'kode_produk' => 'required|string|max:100|unique:produks,kode_produk',
            'barcode' => 'nullable|string|max:100|unique:produks,barcode',
            'nama_produk' => 'required|string|max:255',
            'harga_beli' => 'required|numeric|min:0',
            'harga_jual' => 'required|numeric|min:0',
            'satuan' => 'required|string|max:50',
            'foto' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('foto')) {
            $validated['foto'] = $request->file('foto')
                ->store('produk', 'public');
        }

         // Kategori dan supplier tidak wajib.
        $validated['id_supplier'] = null;

        // Stok awal produk.
        $validated['stok'] = 0;

        Produk::create($validated);

        return redirect()
            ->route('admin.manajemen-produk')
            ->with('success', 'Produk berhasil ditambahkan.');
    }

    // Mengubah produk
    public function update(Request $request, $id)
    {
        if ($response = $this->checkAdmin()) {
            return $response;
        }

        $produk = Produk::findOrFail($id);

        $validated = $request->validate([
            'id_kategori' => 'required|exists:kategoris,id',
            'id_supplier' => 'nullable|exists:suppliers,id',

            'kode_produk' => [
                'required',
                'string',
                'max:100',
                Rule::unique('produks', 'kode_produk')->ignore($produk->id),
            ],

            'barcode' => [
                'nullable',
                'string',
                'max:100',
                Rule::unique('produks', 'barcode')->ignore($produk->id),
            ],

            'nama_produk' => 'required|string|max:255',
            'harga_beli' => 'required|numeric|min:0',
            'harga_jual' => 'required|numeric|min:0',
            'satuan' => 'required|string|max:50',
            'foto' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('foto')) {
            if ($produk->foto) {
                Storage::disk('public')->delete($produk->foto);
            }

            $validated['foto'] = $request->file('foto')
                ->store('produk', 'public');
        } else {
            unset($validated['foto']);
        }

        $produk->update($validated);

        return redirect()
            ->route('admin.manajemen-produk')
            ->with('success', 'Produk berhasil diperbarui.');
    }

    // Menghapus produk
    public function destroy($id)
    {
        if ($response = $this->checkAdmin()) {
            return $response;
        }

        $produk = Produk::findOrFail($id);

        if ($produk->foto) {
            Storage::disk('public')->delete($produk->foto);
        }

        $produk->delete();

        return redirect()
            ->route('admin.manajemen-produk')
            ->with('success', 'Produk berhasil dihapus.');
    }


    //section CRUD kategori

    public function indexKategori(){

    //menampilkan data kategori
    $kategoris = Kategori::latest()->get();

    return Inertia::render('Admin/Kategori/Index',[
        'kategoris' => $kategoris
    ]);


    }


     //menambahkan kategori
    public function storeKategori(Request $request)
    {
    if ($response = $this->checkAdmin()) return $response;

    $validated = $request->validate([
        'nama_kategori' => 'required|string|max:255|unique:kategoris,nama_kategori',
    ]);

    Kategori::create($validated);

    return back()->with('success', 'Kategori berhasil ditambahkan.');
    }

    //menampilkan detail kategori

    public function showKategori($id){

        $kategori = Kategori::findOrFail($id);

        return inertia::render('Admin/Kategori/Show', [
            'kategori' => $kategori
        ]);

    }

     // Mengubah kategori
    public function updateKategori(Request $request, $id)
    {
    if ($response = $this->checkAdmin()) return $response;

    $kategori = Kategori::findOrFail($id);

    $validated = $request->validate([
        'nama_kategori' => 'required|string|max:255|unique:kategoris,nama_kategori,' . $kategori->id,
    ]);

    $kategori->update($validated);

    return back()->with('success', 'Kategori berhasil diperbarui.');
    }

    // Menghapus kategori
    public function destroyKategori($id)
    {
        $kategori = Kategori::findOrFail($id);

        $kategori->delete();

        return redirect()->back()->with('success', 'Kategori berhasil dihapus.');
    }

    

}
