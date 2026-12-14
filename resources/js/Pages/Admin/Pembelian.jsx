
import React, { useEffect, useRef, useState } from "react";
import { Head, router, useForm } from "@inertiajs/react";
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
    const [search, setSearch] = useState(filters.search || "");
    const [kategoriAktif, setKategoriAktif] = useState(
        filters.id_kategori || ""
    );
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

    const daftarProduk = produks?.data ?? [];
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

        alert("Fungsi simpanPembelian terpanggil");
    console.log("DATA FORM:", form.data);

    if (form.processing) return;

    // Pastikan produk sudah dipilih
    if (!produkDipilih) return;

    form.clearErrors();

    form.transform((data) => ({
        id_produk: data.id_produk,
        nama_supplier: data.nama_supplier.trim(),
        alamat: data.alamat.trim(),
        telepon: data.telepon.trim(),
        harga: Number(data.harga),
        jumlah: Number(data.jumlah),
    }));

    form.post(route("admin.pembelian.store"), {
        preserveScroll: true,

        onSuccess: () => {
            setModalPembelian(false);
            setProdukDipilih(null);
            form.reset();
            form.clearErrors();
        },

        onError: (errors) => {
            console.error("Pembelian gagal:", errors);
        },

        onFinish: () => {
            // Kembalikan transformasi form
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
                <div className="mb-7">
                    <h1 className="text-2xl font-bold text-slate-800">
                        Pembelian Barang
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Kelola pembelian barang dan penambahan stok produk.
                    </p>

                    {/* PENCARIAN DAN FILTER */}
                    <div className="mt-6 flex flex-col gap-3 lg:flex-row">

                        <div className="relative flex-1">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama produk, kode, barcode..."
                                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div className="lg:w-64">
                            <select
                                value={kategoriAktif}
                                onChange={(e) =>
                                    setKategoriAktif(e.target.value)
                                }
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500"
                            >
                                <option value="">Semua Kategori</option>

                                {kategoris.map((kategori) => (
                                    <option
                                        key={kategori.id}
                                        value={kategori.id}
                                    >
                                        {kategori.nama_kategori}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* KATALOG PRODUK */}
                <section>
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Katalog Produk
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Pilih produk untuk melakukan pembelian.
                            </p>
                        </div>

                        <span className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600">
                            {produks?.total ?? daftarProduk.length} Produk
                        </span>
                    </div>

                    {daftarProduk.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                            {daftarProduk.map((produk) => (
                                <article
                                    key={produk.id}
                                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    {/* FOTO PRODUK */}
                                    <div className="flex h-36 items-center justify-center bg-slate-100">
                                        {produk.foto ? (
                                            <img
                                                src={`/storage/${produk.foto}`}
                                                alt={produk.nama_produk}
                                                className="h-full w-full object-contain"
                                            />
                                        ) : (
                                            <Package
                                                size={48}
                                                className="text-slate-300"
                                            />
                                        )}
                                    </div>

                                    <div className="p-4">

                                        <div className="mb-2 flex items-center justify-between gap-2">
                                            <span className="truncate rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-600">
                                                {produk.kategori?.nama_kategori || "Tanpa kategori"}
                                            </span>

                                            <span
                                                className={`shrink-0 rounded-md px-2 py-1 text-xs font-semibold ${
                                                    Number(produk.stok_tersedia ?? produk.stok ?? 0) > 0
                                                        ? "bg-green-50 text-green-600"
                                                        : "bg-red-50 text-red-600"
                                                }`}
                                            >
                                                {produk.stok_tersedia ?? produk.stok ?? 0} Stok
                                            </span>
                                        </div>

                                        <h3 className="min-h-10 font-bold text-slate-800">
                                            {produk.nama_produk}
                                        </h3>

                                        <p className="mt-1 text-xs text-slate-400">
                                            Kode: {produk.kode_produk || "-"}
                                        </p>


                                        <div className="mt-4 border-t border-slate-100 pt-3">
                                            <p className="text-xs text-slate-400">
                                                Harga beli terakhir
                                            </p>

                                            <p className="mt-1 text-lg font-bold text-slate-800">
                                                {rupiah(produk.harga_beli)}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => bukaPembelian(produk)}
                                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                                        >
                                            <ShoppingCart size={17} />
                                            Pembelian
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                            <Package
                                size={48}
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
                        <div className="mt-7 flex flex-wrap justify-center gap-2">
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
                                        className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm ${
                                            link.active
                                                ? "bg-blue-600 text-white"
                                                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                                        } disabled:opacity-40`}
                                    >
                                        {previous && <ChevronLeft size={16} />}
                                        {!previous && !next && label}
                                        {next && <ChevronRight size={16} />}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </section>
            </div>

            {/* MODAL PEMBELIAN */}
           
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


{/* INFORMASI PEMBELI */}
<div className="rounded-xl border border-green-200 bg-green-50 p-4">
    <div className="flex items-center gap-3">
        <div className="rounded-full bg-green-100 p-3 text-green-700">
            <ShoppingCart size={22} />
        </div>

        <div>
            <p className="text-xs font-medium text-green-600">
                Pembelian dilakukan oleh
            </p>

            <h3 className="font-bold text-slate-800">
                {admin?.nama || "Admin"}
            </h3>

            <p className="text-xs text-slate-500">
                {admin?.email || "Administrator"}
            </p>
        </div>
    </div>
</div>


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
                                min="1"
                                step="0.01"
                                value={form.data.harga}
                                onChange={(e) => form.setData("harga", e.target.value)}
                                placeholder="Masukkan harga beli"
                                className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                required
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

                   <button type="submit" disabled={form.processing}>
    {form.processing ? "Menyimpan..." : "Simpan Pembelian"}
</button>
                </div>

            </form>
        </div>
    </div>
)}

        </AdminLayout>
    );
}
