import React, { useState } from "react";
import { Head, useForm, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import { toast } from "sonner";
import {
    Search,
    Plus,
    Trash2,
    Users,
    X,
    UserRound,
    Mail,
    Lock,
} from "lucide-react";

export default function Manajemen_Kasir({ kasir = [] }) {

    // STATE
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [showDelete, setShowDelete] = useState(null);

    // FORM INERTIA
    const { data, setData, post, processing, errors, reset } = useForm({
        nama: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    // SEARCH
    const filteredKasir = kasir.filter((item) => {
        const keyword = search.toLowerCase();

        return (
            item.nama.toLowerCase().includes(keyword) ||
            item.email.toLowerCase().includes(keyword)
        );
    });

        // TAMBAH KASIR
        const handleSubmit = (e) => {
            e.preventDefault();

            post("/admin/manajemen-kasir", {
                preserveScroll: true,

                onSuccess: () => {
                    setShowModal(false);
                    reset();
                    toast.success("Kasir berhasil ditambahkan!");
                },

                onError: (errors) => {
                    console.log("VALIDATION ERROR:", errors);
                    toast.error("Periksa kembali data yang dimasukkan!");
                },

                onFinish: () => {
                    console.log("Proses submit selesai");
                },
            });
        };

  // HAPUS KASIR
const handleDelete = (id) => {
    console.log("ID KASIR:", id);

    router.delete(`/admin/manajemen-kasir/${id}`, {
        preserveScroll: true,

        onSuccess: () => {
            setShowDelete(null);
            toast.success("Kasir berhasil dihapus!");
        },

        onError: (errors) => {
            console.log("ERROR DELETE:", errors);
            toast.error("Gagal menghapus kasir!");
        },

        onFinish: () => {
            console.log("Request DELETE selesai");
        },
    });
};
    return (
        <AdminLayout>
            <Head title="Manajemen Kasir" />

            <div className="p-6 space-y-6">

                {/* HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Manajemen Kasir
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Kelola akun kasir toko kamu.
                        </p>
                    </div>

                    <button
                        onClick={() => setShowModal(true)}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                    >
                        <Plus size={18} />
                        Tambah Kasir
                    </button>
                </div>

                {/* TABEL */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">

                    {/* SEARCH */}
                    <div className="p-5 border-b border-gray-200">
                        <div className="relative max-w-md">
                            <Search
                                size={19}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                placeholder="Cari nama atau email kasir..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {/* TABLE */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">

                            <thead className="bg-gray-50 text-gray-600">
                                <tr>
                                    <th className="px-6 py-4">No</th>
                                    <th className="px-6 py-4">Nama Kasir</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Role</th>
                                    <th className="px-6 py-4">Tanggal Dibuat</th>
                                    <th className="px-6 py-4 text-center">Aksi</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">

                                {filteredKasir.length > 0 ? (
                                    filteredKasir.map((item, index) => (
                                        <tr
                                            key={item.id}
                                            className="hover:bg-gray-50 transition"
                                        >
                                            <td className="px-6 py-4 text-gray-600">
                                                {index + 1}
                                            </td>

                                            <td className="px-6 py-4 font-medium text-gray-800">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                                                        {item.nama.charAt(0).toUpperCase()}
                                                    </div>
                                                    {item.nama}
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-gray-600">
                                                {item.email}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                                                    Staff
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-gray-600">
                                                {item.dibuat_pada
                                                    ? new Date(item.dibuat_pada).toLocaleDateString("id-ID", {
                                                        day: "2-digit",
                                                        month: "long",
                                                        year: "numeric",
                                                    })
                                                    : "-"}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex justify-center">
                                                    <button
                                                        onClick={() => setShowDelete(item)}
                                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                                                        title="Hapus kasir"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="px-6 py-12 text-center text-gray-400"
                                        >
                                            <Users size={35} className="mx-auto mb-3 text-gray-300" />

                                            {search
                                                ? "Kasir tidak ditemukan."
                                                : "Belum ada data kasir."}
                                        </td>
                                    </tr>
                                )}

                            </tbody>
                        </table>
                    </div>

                    {/* FOOTER */}
                    <div className="px-6 py-4 border-t border-gray-200 text-sm text-gray-500">
                        Menampilkan {filteredKasir.length} dari {kasir.length} kasir
                    </div>
                </div>
            </div>

            {/* MODAL TAMBAH KASIR */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

                    <div className="bg-white w-full max-w-md rounded-xl shadow-xl">

                        <div className="flex justify-between items-center p-5 border-b">
                            <div>
                                <h2 className="text-lg font-bold text-gray-800">
                                    Tambah Kasir
                                </h2>
                                <p className="text-sm text-gray-500">
                                    Buat akun staff baru.
                                </p>
                            </div>

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    reset();
                                }}
                                className="text-gray-400 hover:text-gray-700"
                            >
                                <X size={21} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-5 space-y-4">

                            {/* NAMA */}
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Nama Kasir
                                </label>

                                <div className="relative">
                                    <UserRound size={18} className="absolute left-3 top-3 text-gray-400" />

                                    <input
                                        type="text"
                                        value={data.nama}
                                        onChange={(e) => setData("nama", e.target.value)}
                                        placeholder="Masukkan nama kasir"
                                        className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                {errors.nama && (
                                    <p className="text-red-500 text-xs mt-1">{errors.nama}</p>
                                )}
                            </div>

                            {/* EMAIL */}
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Email
                                </label>

                                <div className="relative">
                                    <Mail size={18} className="absolute left-3 top-3 text-gray-400" />

                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData("email", e.target.value)}
                                        placeholder="Masukkan email"
                                        className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                {errors.email && (
                                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                                )}
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Password
                                </label>

                                <div className="relative">
                                    <Lock size={18} className="absolute left-3 top-3 text-gray-400" />

                                    <input
                                        type="password"
                                        value={data.password}
                                        onChange={(e) => setData("password", e.target.value)}
                                        placeholder="Minimal 8 karakter"
                                        className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                {errors.password && (
                                    <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                                )}
                            </div>

                            {/* KONFIRMASI PASSWORD */}
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Konfirmasi Password
                                </label>

                                <div className="relative">
                                    <Lock size={18} className="absolute left-3 top-3 text-gray-400" />

                                    <input
                                        type="password"
                                        value={data.password_confirmation}
                                        onChange={(e) => setData("password_confirmation", e.target.value)}
                                        placeholder="Ulangi password"
                                        className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            {/* BUTTON */}
                            <div className="flex justify-end gap-3 pt-3">

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowModal(false);
                                        reset();
                                    }}
                                    className="px-4 py-2.5 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
                                >
                                    Batal
                                </button>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg"
                                >
                                    {processing ? "Menyimpan..." : "Simpan Kasir"}
                                </button>

                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* MODAL KONFIRMASI HAPUS */}
            {showDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

                    <div className="bg-white w-full max-w-sm rounded-xl shadow-xl p-6">

                        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                            <Trash2 className="text-red-600" size={23} />
                        </div>

                        <h2 className="text-lg font-bold text-gray-800 text-center">
                            Hapus Kasir?
                        </h2>

                        <p className="text-sm text-gray-500 text-center mt-2">
                            Apakah kamu yakin ingin menghapus akun{" "}
                            <span className="font-semibold text-gray-700">
                                {showDelete.nama}
                            </span>
                            ?
                        </p>

                        <div className="flex gap-3 mt-6">

                            <button
                                onClick={() => setShowDelete(null)}
                                className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
                            >
                                Batal
                            </button>

                            <button
                                onClick={() => handleDelete(showDelete.id)}
                                className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg"
                            >
                                Hapus
                            </button>

                        </div>
                    </div>
                </div>
            )}

        </AdminLayout>
    );
}
