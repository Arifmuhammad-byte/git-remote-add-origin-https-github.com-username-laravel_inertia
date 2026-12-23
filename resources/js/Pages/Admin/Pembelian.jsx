
import React, { useEffect, useRef, useState } from "react";
import { Head, router, useForm } from "@inertiajs/react";
import toast from "react-hot-toast";
import AdminLayout from "@/Layouts/AdminLayout";
import {
        Search,
        Package,
        ShoppingCart,
        X,
        ChevronLeft,
        ChevronRight,
        Truck,
    } from "lucide-react";

    export default function Pembelian({
        produks,
        kategoris = [],
        filters = {},
        admin = null,
    }) {
     // filter kategori
    const [kategoriAktif, setKategoriAktif] = useState("");
    //pencarian
    const [search, setSearch] = useState("");

    const [modalPembelian, setModalPembelian] = useState(false);
    const [produkDipilih, setProdukDipilih] = useState(null);

    const form = useForm({
        id_produk: "",
        nama_supplier: "",
        alamat: "",
        telepon: "",
        harga: "",
        jumlah: 1,
    });

    //fungsi filter kategori
    const filterKategori = (id) => {
    setKategoriAktif(id);
    };
 
     // fungsi search
    const daftarProduk = (produks?.data ?? []).filter((produk) => {const cocokPencarian =
        (produk.nama_produk ?? "").toLowerCase().includes(search.toLowerCase()) ||
        (produk.kode_produk ?? "").toLowerCase().includes(search.toLowerCase());

        //fungsi filter kategori
    const cocokKategori =
        kategoriAktif === "" ||
        String(produk.id_kategori) === String(kategoriAktif);

    return cocokPencarian && cocokKategori;
    });
    
    const links = produks?.links ?? [];

    const rupiah = (angka) =>
        new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(Number(angka) || 0);

    // Mencegah request filter saat pertama kali halaman dibuka
    const firstRender = useRef(true);

    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }

        const timer = setTimeout(() => {
            router.get(
                route("admin.pembelian.index"),
                {
                    search,
                    id_kategori: kategoriAktif,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                }
            );
        }, 400);

        return () => clearTimeout(timer);
    }, [search, kategoriAktif]);

    // Membuka modal pembelian
    const bukaPembelian = (produk) => {
        setProdukDipilih(produk);
        form.clearErrors();

        form.setData({
            id_produk: produk.id,
            nama_supplier: "",
            alamat: "",
            telepon: "",
            harga: produk.harga_beli ?? "",
            jumlah: 1,
        });

        setModalPembelian(true);
    };

    // Menutup modal
    const tutupModal = () => {
        if (form.processing) return;

        setModalPembelian(false);
        setProdukDipilih(null);
        form.reset();
        form.clearErrors();
    };

   
    // Menyimpan pembelian
    const simpanPembelian = (e) => {
        e.preventDefault();

        if (form.processing) return;

        if (!produkDipilih) {
            toast.error("Silakan pilih produk terlebih dahulu");
            return;
        }

        form.clearErrors();

        form.transform((data) => ({
            id_produk: data.id_produk,
            nama_supplier: data.nama_supplier.trim(),
            alamat: data.alamat.trim(),
            telepon: data.telepon.trim(),
            harga: Number(data.harga),
            jumlah: Number(data.jumlah),
        }));

        form.post("/admin/pembelian", {
            preserveScroll: true,

            onSuccess: () => {
                toast.success("Pembelian berhasil!");

                // Tutup modal pembelian
                setModalPembelian(false);
                setProdukDipilih(null);

                // Reset form
                form.reset();
                form.clearErrors();
            },

            onError: (errors) => {
                console.error("Pembelian gagal:", errors);
                toast.error("Pembelian gagal. Periksa kembali data.");
            },

            onFinish: () => {
                form.transform((data) => data);
            },
        });
    };



    const subtotal =
        Number(form.data.harga || 0) *
        Number(form.data.jumlah || 0);

    return (
        <AdminLayout>
            <Head title="Pembelian Barang" />

            <div className="min-h-screen bg-slate-50 px-4 py-6 md:px-7">

                {/* HEADER */}
                <div className="mb-7 ">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
    <div>
        <h1 className="text-2xl font-bold text-slate-800">
            Pembelian Barang
        </h1>

        <p className="mt-1 text-sm text-slate-500">
            Kelola pembelian barang dan penambahan stok produk.
        </p>
    </div>

             </div>
                    {/*  FILTER */}
                    <div className="mt-6 flex flex-col gap-3 lg:flex-row">

                         {/* SEMUA KATEGORI */}
                    <button
                        onClick={() => filterKategori('')}
                        className={`px-5 py-2 rounded-full whitespace-nowrap
                        ${
                            !kategoriAktif
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                        Semua
                    </button>

                    {/* DATA KATEGORI */}
                    {kategoris.map((kategori) => (

                        <button
                            key={kategori.id}
                            onClick={() =>
                                filterKategori(kategori.id)
                            }
                            className={`px-5 py-2 rounded-full whitespace-nowrap
                            ${
                                String(kategoriAktif) === String(kategori.id)
                                ? 'bg-blue-500 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {kategori.nama_kategori}
                        </button>

                    ))}

                
                    </div>
                </div>

              
          {/* KATALOG PRODUK */}
       <section className="w-full bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-6">

       {/* Pencarian di kanan */}
         <div className="flex justify-end mb-5">
    <div className="relative w-full sm:w-72">
        <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        </div>
      </div>
       
       {daftarProduk.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">

            {daftarProduk.map((produk) => (
                <article
                    key={produk.id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-md"
                >

                
                    {/* FOTO PRODUK */}
                    <div className="h-28 w-full overflow-hidden bg-slate-100 sm:h-32">
                        {produk.foto ? (
                            <img
                                src={`/storage/${produk.foto}`}
                                alt={produk.nama_produk}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center">
                                <Package
                                    size={36}
                                    className="text-slate-300"
                                />
                            </div>
                        )}
                    </div>

                    <div className="p-3">

                        <div className="mb-2 flex flex-wrap items-center justify-between gap-1">
                            <span className="max-w-full truncate rounded-md bg-blue-50 px-2 py-1 text-[10px] font-medium text-blue-600">
                                {produk.kategori?.nama_kategori || "Tanpa kategori"}
                            </span>

                            <span
                                className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold ${
                                    Number(produk.stok_tersedia ?? produk.stok ?? 0) > 0
                                        ? "bg-green-50 text-green-600"
                                        : "bg-red-50 text-red-600"
                                }`}
                            >
                                {produk.stok_tersedia ?? produk.stok ?? 0} Stok
                            </span>
                        </div>

                        <h3 className="min-h-9 text-sm font-bold leading-5 text-slate-800 line-clamp-2">
                            {produk.nama_produk}
                        </h3>

                        <p className="mt-1 truncate text-[10px] text-slate-400">
                            Kode: {produk.kode_produk || "-"}
                        </p>

                        <div className="mt-3 border-t border-slate-100 pt-2">
                            <p className="text-[10px] text-slate-400">
                                Harga beli terakhir
                            </p>

                            <p className="mt-1 text-sm font-bold text-slate-800">
                                {rupiah(produk.harga_beli)}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => bukaPembelian(produk)}
                            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                        >
                            <ShoppingCart size={14} />
                            Pembelian
                        </button>
                    </div>
                </article>
            ))}
        </div>
    ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white py-12 text-center">
            <Package
                size={40}
                className="mx-auto mb-3 text-slate-300"
            />

            <h3 className="font-semibold text-slate-700">
                Produk tidak ditemukan
            </h3>

            <p className="mt-1 text-sm text-slate-400">
                Silakan coba pencarian lainnya.
            </p>
        </div>
    )}

    {/* PAGINATION */}
    {links.length > 0 && (
        <div className="mt-6 flex flex-wrap justify-center gap-2">
            {links.map((link, index) => {
                const label = link.label
                    .replace(/<[^>]*>/g, "")
                    .replace(/&laquo;/g, "«")
                    .replace(/&raquo;/g, "»");

                const previous =
                    label.includes("Previous") || label.trim() === "«";

                const next =
                    label.includes("Next") || label.trim() === "»";

                return (
                    <button
                        key={index}
                        type="button"
                        disabled={!link.url}
                        onClick={() =>
                            link.url &&
                            router.visit(link.url, {
                                preserveScroll: true,
                                preserveState: true,
                            })
                        }
                        className={`flex items-center gap-1 rounded-lg px-3 py-2 text-xs ${
                            link.active
                                ? "bg-blue-600 text-white"
                                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                        } disabled:opacity-40`}
                    >
                        {previous && <ChevronLeft size={14} />}
                        {!previous && !next && label}
                        {next && <ChevronRight size={14} />}
                    </button>
                );
            })}
        </div>
            )}
        </section>
        </div>

          
           
        {/* MODAL PEMBELIAN */}
    {modalPembelian && produkDipilih && (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm">

        <div className="my-auto max-h-[95vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* HEADER MODAL */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">
                        Form Pembelian Produk
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Lengkapi informasi pembelian barang.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={tutupModal}
                    disabled={form.processing}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                    <X size={20} />
                </button>
            </div>

            <form
                onSubmit={simpanPembelian}
                className="space-y-5 p-6"
            >

                {/* PRODUK */}
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-white p-3 text-blue-600">
                            <Package size={25} />
                        </div>

                        <div>
                            <p className="text-xs font-medium text-blue-500">
                                Produk dipilih
                            </p>
                            <h3 className="font-bold text-slate-800">
                                {produkDipilih.nama_produk}
                            </h3>
                            <p className="text-xs text-slate-500">
                                Stok saat ini: {produkDipilih.stok_tersedia ?? produkDipilih.stok ?? 0}
                            </p>
                        </div>
                    </div>
                </div>

                {/* FORM LANDSCAPE */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    {/* SUPPLIER */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                            <Truck size={19} className="text-blue-600" />
                            <h3 className="font-bold text-slate-800">
                                Informasi Supplier
                            </h3>
                        </div>

                        <div>
                            <label htmlFor="nama_supplier" className="mb-1 block text-sm font-medium text-slate-700">
                                Nama Supplier
                            </label>
                            <input
                                id="nama_supplier"
                                type="text"
                                value={form.data.nama_supplier}
                                onChange={(e) => form.setData("nama_supplier", e.target.value)}
                                placeholder="Masukkan nama supplier"
                                className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                required
                            />
                            {form.errors.nama_supplier && (
                                <p className="mt-1 text-xs text-red-600">
                                    {form.errors.nama_supplier}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="alamat" className="mb-1 block text-sm font-medium text-slate-700">
                                Alamat Supplier
                            </label>
                            <textarea
                                id="alamat"
                                value={form.data.alamat}
                                onChange={(e) => form.setData("alamat", e.target.value)}
                                placeholder="Masukkan alamat supplier"
                                rows={3}
                                className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                            {form.errors.alamat && (
                                <p className="mt-1 text-xs text-red-600">
                                    {form.errors.alamat}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="telepon" className="mb-1 block text-sm font-medium text-slate-700">
                                Nomor Telepon Supplier
                            </label>
                            <input
                                id="telepon"
                                type="text"
                                value={form.data.telepon}
                                onChange={(e) => form.setData("telepon", e.target.value)}
                                placeholder="08xxxxxxxxxx"
                                className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                            {form.errors.telepon && (
                                <p className="mt-1 text-xs text-red-600">
                                    {form.errors.telepon}
                                </p>
                            )}
                        </div>
                    </section>

                    {/* DETAIL PEMBELIAN */}
                    <section className="space-y-4">
                        <div className="border-b border-slate-100 pb-3">
                            <h3 className="font-bold text-slate-800">
                                Detail Pembelian
                            </h3>
                        </div>

                        <div>
                <label htmlFor="harga" className="mb-1 block text-sm font-medium text-slate-700">
                  Harga Beli
               </label>

                <input
                  id="harga"
                   type="number"
                   value={form.data.harga}
                     readOnly
                     className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 p-3 text-sm text-slate-500 outline-none"
                      />

                     {form.errors.harga && (
                  <p className="mt-1 text-xs text-red-600">
            {form.errors.harga}
        </p>
            )}
            </div>

                <div>
                    <label htmlFor="jumlah" className="mb-1 block text-sm font-medium text-slate-700">
                        Jumlah
                    </label>
                            <input
                                id="jumlah"
                                type="number"
                                min="1"
                                step="1"
                                value={form.data.jumlah}
                                onChange={(e) => form.setData("jumlah", e.target.value)}
                                placeholder="Masukkan jumlah"
                                className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                required
                            />
                            {form.errors.jumlah && (
                                <p className="mt-1 text-xs text-red-600">
                                    {form.errors.jumlah}
                                </p>
                            )}
                        </div>

                        {/* TOTAL */}
                        <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
                            <p className="text-sm text-slate-500">
                                Total Pembelian
                            </p>
                            <p className="mt-1 text-2xl font-bold text-blue-600">
                                {rupiah(subtotal)}
                            </p>
                        </div>
                    </section>
                </div>

                {/* ERROR */}
                {Object.keys(form.errors).length > 0 && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                        <p className="mb-1 font-semibold">
                            Pembelian belum dapat disimpan:
                        </p>
                        {Object.entries(form.errors).map(([field, message]) => (
                            <p key={field}>• {message}</p>
                        ))}
                    </div>
                )}

                {/* TOMBOL */}
                <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                    <button
                        type="button"
                        onClick={tutupModal}
                        disabled={form.processing}
                        className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                    >
                        Batal
                    </button>
                    <button
                  type="submit"
                   disabled={form.processing} 
                  className="rounded-xl border border-blue-500 bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:border-blue-600 hover:bg-blue-600 disabled:opacity-50"
                 >
                {form.processing ? "Menyimpan..." : "Konfirmasi Pembelian"}
                   </button>
                </div>

            </form>
        </div>
    </div>
)}

        </AdminLayout>
    );
}
