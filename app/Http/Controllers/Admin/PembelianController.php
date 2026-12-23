<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class PembelianController extends Controller
{
    /**
     * Menampilkan katalog produk pembelian.
     */
    public function index(Request $request)
    {
        
         $search = $request->input('search');
         $idKategori = $request->id_kategori;

        $produks = DB::table('produks')
            ->leftJoin(
                'kategoris',
                'produks.id_kategori',
                '=',
                'kategoris.id'
            )
            ->select(
                'produks.*',
                'kategoris.nama_kategori as nama_kategori'
            )
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where(
                        'produks.nama_produk',
                        'like',
                        "%{$search}%"
                    )
                    ->orWhere(
                        'produks.kode_produk',
                        'like',
                        "%{$search}%"
                    )
                    ->orWhere(
                        'produks.barcode',
                        'like',
                        "%{$search}%"
                    );
                });
            })
            ->when($idKategori, function ($query, $idKategori) {
                $query->where(
                    'produks.id_kategori',
                    $idKategori
                );
            })
            ->orderBy('produks.nama_produk')
            ->paginate(12)
            ->withQueryString();

        // Menyesuaikan struktur kategori dengan UI React.
        $produks->through(function ($produk) {
            $produk->kategori = [
                'nama_kategori' =>
                    $produk->nama_kategori ?? 'Tanpa kategori'
            ];

            unset($produk->nama_kategori);

            return $produk;
        });

        $kategoris = DB::table('kategoris')
            ->select('id', 'nama_kategori')
            ->orderBy('nama_kategori')
            ->get();

        $user = Auth::user();

        $admin = [
            'nama' => $user->nama ?? $user->name ?? 'Admin',
            'email' => $user->email ?? 'Administrator',
        ];

        return Inertia::render('Admin/Pembelian', [
            'produks' => $produks,
            'kategoris' => $kategoris,
            'filters' => [
                'search' => $search ?? '',
                'id_kategori' => $idKategori ?? '',
            ],
            'admin' => $admin,
        ]);
    }

    /**
     * Menyimpan transaksi pembelian.
     */
    public function store(Request $request)
    {

        $validator = Validator::make($request->all(), [
            'id_produk' => [
                'required',
                'integer',
                'exists:produks,id',
            ],

            'nama_supplier' => [
                'required',
                'string',
                'max:255',
            ],

            'alamat' => [
                'nullable',
                'string',
                'max:1000',
            ],

            'telepon' => [
                'nullable',
                'string',
                'max:20',
            ],

            'harga' => [
                'required',
                'numeric',
                'min:1',
            ],

            'jumlah' => [
                'required',
                'integer',
                'min:1',
            ],
        ]);

        $validator->validate();

        DB::transaction(function () use ($request) {

            // 1. Mengambil produk dan mengunci data stok.
            $produk = DB::table('produks')
                ->where('id', $request->id_produk)
                ->lockForUpdate()
                ->first();

            if (!$produk) {
                throw ValidationException::withMessages([
                    'id_produk' => 'Produk tidak ditemukan.',
                ]);
            }

            // 2. Mencari supplier berdasarkan nama.
            $supplier = DB::table('suppliers')
                ->where(
                    'nama_supplier',
                    trim($request->nama_supplier)
                )
                ->first();

            // 3. Jika supplier belum tersedia, buat supplier baru.
            if ($supplier) {

                $idSupplier = $supplier->id;

                DB::table('suppliers')
                    ->where('id', $idSupplier)
                    ->update([
                        'alamat' => $request->alamat,
                        'telepon' => $request->telepon,
                        'updated_at' => now(),
                    ]);

            } else {

                $idSupplier = DB::table('suppliers')
                    ->insertGetId([
                        'nama_supplier' => trim(
                            $request->nama_supplier
                        ),
                        'alamat' => $request->alamat,
                        'telepon' => $request->telepon,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
            }

            // 4. Menghitung total pembelian.
            $harga = (float) $request->harga;
            $jumlah = (int) $request->jumlah;

            $subtotal = $harga * $jumlah;

            // 5. Membuat nomor faktur.
            $noFaktur = 'PB-' .
                now()->format('YmdHis') .
                '-' . random_int(100, 999);

            // 6. Menyimpan transaksi pembelian.
            $idPembelian = DB::table('pembelians')
                ->insertGetId([
                    'no_faktur' => $noFaktur,
                    'id_supplier' => $idSupplier,
                    'id_pengguna' => Auth::id(),
                    'total_pembelian' => $subtotal,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

            // 7. Menyimpan detail pembelian.
            DB::table('detail_pembelians')
                ->insert([
                    'id_pembelian' => $idPembelian,
                    'id_produk' => $produk->id,
                    'harga' => $harga,
                    'jumlah' => $jumlah,
                    'subtotal' => $subtotal,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

            // 8. Menambahkan stok produk.
            DB::table('produks')
                ->where('id', $produk->id)
                ->increment('stok', $jumlah, [
                    'harga_beli' => $harga,
                    'id_supplier' => $idSupplier,
                    'updated_at' => now(),
                ]);
        });

        return redirect()
            ->route('admin.pembelian.index')
            ->with('success', 'Pembelian berhasil disimpan dan stok produk telah ditambahkan.');
    }
}
