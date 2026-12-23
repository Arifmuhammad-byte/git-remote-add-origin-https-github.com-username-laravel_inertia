
import React, { useState, useMemo } from "react";
import { Head, Link } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import {
    Search,
    CalendarDays,
    ShoppingCart,
    Package,
    Eye,
    ChevronLeft,
    ChevronRight,
    Filter,
    Truck,
    Receipt,
    X,
    Building2,
    Clock,
} from "lucide-react";

export default function RiwayatPembelian({ pembelians }) {

    const [search, setSearch] = useState("");
    const [filterWaktu, setFilterWaktu] = useState("semua");

    //function tombol detail 
    const [selectedPembelian, setSelectedPembelian] = useState(null);

    const dataPembelian = pembelians?.data || [];

    // Filter waktu dan pencarian
    const filteredPembelian = useMemo(() => {

        const sekarang = new Date();

        return dataPembelian.filter((item) => {

            const tanggal = new Date(item.created_at);

            // Filter pencarian
            const cocokSearch =
                item.no_faktur?.toLowerCase().includes(search.toLowerCase()) ||
                item.supplier?.nama_supplier?.toLowerCase().includes(search.toLowerCase());

            // Filter waktu
            let cocokWaktu = true;

            const selisihHari = Math.floor(
                (new Date(
                    sekarang.getFullYear(),
                    sekarang.getMonth(),
                    sekarang.getDate()
                ) -
                new Date(
                    tanggal.getFullYear(),
                    tanggal.getMonth(),
                    tanggal.getDate()
                )) / (1000 * 60 * 60 * 24)
            );

            if (filterWaktu === "hari_ini") {
                cocokWaktu = selisihHari === 0;
            } else if (filterWaktu === "3_hari") {
                cocokWaktu = selisihHari >= 0 && selisihHari < 3;
            } else if (filterWaktu === "7_hari") {
                cocokWaktu = selisihHari >= 0 && selisihHari < 7;
            } else if (filterWaktu === "30_hari") {
                cocokWaktu = selisihHari >= 0 && selisihHari < 30;
            }

            return cocokSearch && cocokWaktu;
        });

    }, [dataPembelian, search, filterWaktu]);

    // Format rupiah
    const formatRupiah = (angka) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(angka || 0);
    };

    // Format tanggal
    const formatTanggal = (tanggal) => {
        return new Date(tanggal).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <AdminLayout>
            <Head title="Riwayat Pembelian" />

            <div className="space-y-6">

                {/* HEADER */}
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Riwayat Pembelian
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Kelola dan pantau seluruh transaksi pembelian barang.
                    </p>
                </div>

                {/* FILTER DAN PENCARIAN */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                        {/* Filter Waktu */}
                        <div className="flex items-center gap-2 flex-wrap">

                            <Filter size={17} className="text-slate-500" />

                            {[
                                { label: "Semua", value: "semua" },
                                { label: "Hari Ini", value: "hari_ini" },
                                { label: "3 Hari", value: "3_hari" },
                                { label: "7 Hari", value: "7_hari" },
                                { label: "30 Hari", value: "30_hari" },
                            ].map((filter) => (

                                <button
                                    key={filter.value}
                                    onClick={() => setFilterWaktu(filter.value)}
                                    className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                                        filterWaktu === filter.value
                                            ? "bg-blue-600 text-white shadow-sm"
                                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                                >
                                    {filter.label}
                                </button>

                            ))}

                        </div>

                          {/* Pencarian */}
                        <div className="relative w-full lg:w-80">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nomor faktur atau supplier..."
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                    </div>

                </div>

                {/* TABEL RIWAYAT */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

                    <div className="p-5 border-b border-slate-100">
                        <h2 className="font-semibold text-slate-800">
                            Daftar Transaksi Pembelian
                        </h2>

                        <p className="text-xs text-slate-500 mt-1">
                            Menampilkan {filteredPembelian.length} transaksi pada halaman ini.
                        </p>
                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-sm text-left">

                            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                                <tr>
                                    <th className="px-5 py-4">No</th>
                                    <th className="px-5 py-4">Nomor Faktur</th>
                                    <th className="px-5 py-4">Tanggal</th>
                                    <th className="px-5 py-4">Supplier</th>
                                    <th className="px-5 py-4 text-center">Jumlah Produk</th>
                                    <th className="px-5 py-4">Total Pembelian</th>
                                    <th className="px-5 py-4 text-center">Aksi</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {filteredPembelian.length > 0 ? (

                                    filteredPembelian.map((item, index) => (

                                        <tr
                                            key={item.id}
                                            className="hover:bg-slate-50 transition"
                                        >

                                            <td className="px-5 py-4 text-slate-500">
                                                {index + 1}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className="font-semibold text-black-600">
                                                    {item.no_faktur}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4 text-slate-600 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <CalendarDays size={15} className="text-slate-400" />
                                                    {formatTanggal(item.created_at)}
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2">
                                                    <Truck size={16} className="text-slate-400" />

                                                    <span className="font-medium text-slate-700">
                                                        {item.supplier?.nama_supplier || "-"}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-center">
                                                <span className="px-2.5 py-1 rounded-md bg-green-50 text-green-700 font-medium text-xs">
                                                    {item.detail_pembelians?.reduce(
                                                        (total, detail) =>
                                                            total + Number(detail.jumlah || 0),
                                                        0
                                                    ) || 0} unit
                                                </span>
                                            </td>

                                            <td className="px-5 py-4 font-semibold text-slate-800 whitespace-nowrap">
                                                {formatRupiah(item.total_pembelian)}
                                            </td>

                                            <td className="px-5 py-4 text-center">
                                                  <button
                                                    onClick={() => setSelectedPembelian(item)}
                                                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition text-xs font-semibold"
                                                    >
                                                    <Eye size={15} />
                                                    Detail
                                                </button>
                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="px-5 py-12 text-center"
                                        >
                                            <Package
                                                size={36}
                                                className="mx-auto text-slate-300 mb-3"
                                            />

                                            <p className="font-medium text-slate-600">
                                                Tidak ada riwayat pembelian
                                            </p>

                                            <p className="text-xs text-slate-400 mt-1">
                                                Coba ubah pencarian atau filter waktu.
                                            </p>
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                     {/*Modal detail pembelian*/}
                    {selectedPembelian && (
                        <div
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                            onClick={() => setSelectedPembelian(null)}
                        >
                            <div
                                className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* Header */}
                                <div className="flex items-center justify-between px-6 pt-6 pb-5">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-800">
                                            Detail Pembelian
                                        </h2>
                                        <p className="text-sm text-gray-400 mt-1">
                                            Informasi transaksi dan produk
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setSelectedPembelian(null)}
                                        className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="px-6 pb-6 max-h-[70vh] overflow-y-auto">

                                    {/* Detail Produk */}
                                    <div className="mb-5">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-bold text-gray-800">
                                                Detail Produk
                                            </h3>

                                            <span className="text-xs text-gray-400">
                                                {selectedPembelian.detail_pembelians?.length || 0} Produk
                                            </span>
                                        </div>

                                        <div className="space-y-3">
                                            {selectedPembelian.detail_pembelians?.map((detail) => (
                                                <div
                                                    key={detail.id}
                                                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition"
                                                >
                                                    {/* Foto */}
                                                    <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center overflow-hidden shrink-0">
                                                        {detail.produk?.foto ? (
                                                            <img
                                                                src={`/storage/${detail.produk.foto}`}
                                                                alt={detail.produk.nama_produk}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        ) : (
                                                            <Package size={26} className="text-gray-300" />
                                                        )}
                                                    </div>

                                                    {/* Informasi Produk */}
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="font-semibold text-gray-800 truncate">
                                                            {detail.produk?.nama_produk || "-"}
                                                        </h4>

                                                        <p className="text-xs text-gray-400 mt-1">
                                                            {detail.produk?.kode_produk || "-"}
                                                        </p>

                                                        <p className="text-xs text-blue-600 font-medium mt-1">
                                                            {detail.produk?.kategori?.nama_kategori || "-"}
                                                        </p>
                                                    </div>

                                                    {/* Harga */}
                                                    <div className="text-right shrink-0">
                                                        <p className="text-sm font-bold text-gray-800">
                                                            Rp {Number(detail.harga).toLocaleString("id-ID")}
                                                        </p>

                                                        <p className="text-xs text-gray-400 mt-1">
                                                            {detail.jumlah} {detail.produk?.satuan || "pcs"}
                                                        </p>

                                                        <p className="text-xs font-semibold text-blue-600 mt-1">
                                                            Rp {Number(detail.subtotal).toLocaleString("id-ID")}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}

                                            {(!selectedPembelian.detail_pembelians ||
                                                selectedPembelian.detail_pembelians.length === 0) && (
                                                <div className="py-10 text-center">
                                                    <Package size={35} className="mx-auto text-gray-300 mb-3" />
                                                    <p className="text-sm text-gray-400">
                                                        Tidak ada produk dalam pembelian ini.
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Informasi Supplier */}
                                    <div className="bg-blue-50/70 rounded-2xl p-5 mb-5">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Building2 size={18} className="text-blue-600" />
                                            <h3 className="font-semibold text-gray-800">
                                                Informasi Supplier
                                            </h3>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-xs text-gray-400 mb-1">
                                                    Nama Supplier
                                                </p>
                                                <p className="text-sm font-semibold text-gray-800">
                                                    {selectedPembelian.supplier?.nama_supplier || "-"}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-400 mb-1">
                                                    Nomor Telepon
                                                </p>
                                                <p className="text-sm font-semibold text-gray-800">
                                                    {selectedPembelian.supplier?.telepon || "-"}
                                                </p>
                                            </div>

                                            <div className="col-span-2">
                                                <p className="text-xs text-gray-400 mb-1">
                                                    Alamat Supplier
                                                </p>
                                                <p className="text-sm font-medium text-gray-700">
                                                    {selectedPembelian.supplier?.alamat || "-"}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Informasi Transaksi */}
                                    <div className="bg-gray-50 rounded-2xl p-5 mb-6">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Clock size={18} className="text-blue-600" />
                                            <h3 className="font-semibold text-gray-800">
                                                Informasi Transaksi
                                            </h3>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-xs text-gray-400 mb-1">
                                                    Nomor Faktur
                                                </p>
                                                <p className="text-sm font-semibold text-gray-800">
                                                    {selectedPembelian.no_faktur || "-"}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-400 mb-1">
                                                    ID Pembelian
                                                </p>
                                                <p className="text-sm font-semibold text-gray-800">
                                                    #{selectedPembelian.id}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-400 mb-1">
                                                    Tanggal Transaksi
                                                </p>
                                                <p className="text-sm font-semibold text-gray-800">
                                                    {selectedPembelian.created_at
                                                        ? new Date(selectedPembelian.created_at).toLocaleDateString(
                                                            "id-ID",
                                                            {
                                                                day: "2-digit",
                                                                month: "long",
                                                                year: "numeric",
                                                            }
                                                        )
                                                        : "-"}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-400 mb-1">
                                                    Jam Transaksi
                                                </p>
                                                <p className="text-sm font-semibold text-gray-800">
                                                    {selectedPembelian.created_at
                                                        ? new Date(selectedPembelian.created_at).toLocaleTimeString(
                                                            "id-ID",
                                                            {
                                                                hour: "2-digit",
                                                                minute: "2-digit",
                                                                second: "2-digit",
                                                                hour12: false,
                                                            }
                                                        ) + " WIB"
                                                        : "-"}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                

                                </div>

                            </div>
                        </div>
                    )}

                    

                    {/* PAGINATION */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-4 border-t border-slate-100">

                        <p className="text-xs text-slate-500">
                            Menampilkan {pembelians?.from || 0} - {pembelians?.to || 0}
                            {" "}dari {pembelians?.total || 0} transaksi.
                        </p>

                        <div className="flex items-center gap-2">

                            {pembelians?.links?.map((link, index) => (

                                <Link
                                    key={index}
                                    href={link.url || "#"}
                                    preserveScroll
                                    className={`min-w-9 h-9 px-3 flex items-center justify-center rounded-lg text-sm border ${
                                        link.active
                                            ? "bg-blue-600 text-white border-blue-600"
                                            : link.url
                                                ? "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                                : "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed"
                                    }`}
                                    onClick={(e) => {
                                        if (!link.url) e.preventDefault();
                                    }}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />

                            ))}

                        </div>

                    </div>

                </div>

            </div>
        </AdminLayout>
    );
}
