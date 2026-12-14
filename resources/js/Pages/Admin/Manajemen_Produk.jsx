
import React, { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import toast from "react-hot-toast";
import { Head, Link, router, useForm } from "@inertiajs/react";

//simbol dari lucide-react
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    Package,
    Image as ImageIcon,
    ChevronLeft,
    ChevronRight,
    AlertCircle,
    Tag,
    Check,
} from "lucide-react";


//Kode ini berfungsi menerima data dari Laravel melalui Inertia.js, 
// kemudian data tersebut digunakan React untuk menampilkan halaman manajemen produk.
export default function ManajemenProduk({
    produks,
    kategoris = [],
    suppliers = [],
    filters = {},
}) 

//useState adalah React Hook untuk menyimpan dan mengubah data atau kondisi komponen, seperti modal,
//  edit, pencarian, dan hapus produk. Ketika nilainya berubah, tampilan React diperbarui otomatis.
{
    // filter kategori
    const kategoriAktif = filters.id_kategori || '';
    
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [search, setSearch] = useState(filters.search || "");
    const [deleteTarget, setDeleteTarget] = useState(null);
    // STATE MODAL KATEGORI
    const [showKategori, setShowKategori] = useState(false);
    const [editKategori, setEditKategori] = useState(null);

    
    //useForm digunakan untuk mempermudah pengelolaan formulir CRUD di React Inertia,
    // mulai dari mengisi data, mengirim ke Laravel, memperbarui data, hingga menangani error.

    // FORM KATEGORI
    const {
    data: kategoriData,
    setData: setKategoriData,
    post: postKategori,
    put: putKategori,
    processing: kategoriProcessing,
    errors: kategoriErrors,
    reset: resetKategori,
    clearErrors: clearKategoriErrors,
    } = useForm({
    nama_kategori: "",
    });


    // form produk
   const {
    data,
    setData,
    post,
    transform,
    processing,
    errors,
    reset,
    clearErrors,
} = useForm({
    id_kategori: "",
    id_supplier: "",
    kode_produk: "",
    barcode: "",
    nama_produk: "",
    harga_beli: "",
    harga_jual: "",
    satuan: "",
    foto: null,
});


   //filter kategori
 const filterKategori = (id) => {
        router.get('/admin/manajemen-produk',
            {
                id_kategori: id || undefined,
            },
            {
                preserveState: true,
                preserveScroll: true,
            }
        );
    };

    

    const rupiah = (value) =>
        new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
        }).format(value || 0);

    const openCreate = () => {
        setEditing(null);
        reset();
        clearErrors();
        setModalOpen(true);
    };

    const openEdit = (produk) => {
        setEditing(produk);
        clearErrors();

        setData({
            id_kategori: produk.id_kategori || "",
            id_supplier: produk.id_supplier || "",
            kode_produk: produk.kode_produk || "",
            barcode: produk.barcode || "",
            nama_produk: produk.nama_produk || "",
            harga_beli: produk.harga_beli || "",
            harga_jual: produk.harga_jual || "",
            satuan: produk.satuan || "",
            foto: null,
        });

        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditing(null);
        reset();
        clearErrors();
    };

   
    const submit = (e) => {
    e.preventDefault();

    if (editing) {
        transform((data) => ({
            ...data,
            _method: "put",
        }));

        post(`/admin/manajemen-produk/${editing.id}`, {
            forceFormData: true,

            onSuccess: () => {
            toast.success("Produk berhasil diedit!");
            closeModal();
        },

            onError: () => {
           toast.error("Produk gagal diedit!.");
        },

            onFinish: () => {
                transform((data) => data);
            },
        });
    } else {
        transform((data) => data);

        post("/admin/manajemen-produk", {
            forceFormData: true,

            onSuccess: () => {
            toast.success("Produk berhasil ditambahkan!");
            closeModal();
        },
           onError: () => {
           toast.error("Produk gagal ditambahkan. Periksa kembali data.");
        },
        });
    }
};


    const handleSearch = (e) => {
        e.preventDefault();

        router.get(
            "/admin/manajemen-produk",
            { search },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };

    
const deleteProduk = () => {
    if (!deleteTarget) return;

    const id = deleteTarget.id;

    router.delete(`/admin/manajemen-produk/${id}`, {
        onSuccess: () => {
            toast.success("Produk berhasil dihapus!");
            setDeleteTarget(null);
        },

        onError: () => {
            toast.error("Produk gagal dihapus!");
        },
    });
};


    // BUKA FORM TAMBAH KATEGORI
const openCreateKategori = () => {
    setEditKategori(null);
    resetKategori();
    clearKategoriErrors();
};

// EDIT KATEGORI
const openEditKategori = (kategori) => {
    setEditKategori(kategori);
    clearKategoriErrors();

    setKategoriData({
        nama_kategori: kategori.nama_kategori,
    });
};

// SIMPAN KATEGORI
const submitKategori = (e) => {
    e.preventDefault();

    if (editKategori) {
        putKategori(`/admin/kategori/${editKategori.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                resetKategori();
                setEditKategori(null);
            },
        });
    } else {
        postKategori("/admin/kategori", {
            preserveScroll: true,
            onSuccess: () => {
                resetKategori();
            },
        });
    }
};

// HAPUS KATEGORI
const deleteKategori = (id) => {
    if (!confirm("Yakin ingin menghapus kategori ini?")) return;

    router.delete(`/admin/kategori/${id}`, {
        preserveScroll: true,
    });
};

    

    const inputClass =
        "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100";

    const labelClass =
        "mb-1.5 block text-sm font-medium text-gray-700";

    const errorText = (name) =>
        errors[name] ? (
            <p className="mt-1 text-xs text-red-500">{errors[name]}</p>
        ) : null;

        

        

    return (
        <AdminLayout>
            <Head title="Manajemen Produk" />

            <div className="space-y-6 p-4 md:p-6">
                {/* HEADER */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Manajemen Produk
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Kelola data produk, kategori, supplier, dan harga.
                        </p>
                    </div>

              
<div className="flex items-center gap-3">

    {/* Tombol Kelola Kategori */}
    <button
        type="button"
        onClick={() => setShowKategori(true)}
        className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:border-teal-300 hover:bg-gray-50 hover:text-teal-700"
    >
        <Tag size={18} />
        Kelola Kategori
    </button>

        {/* Tombol Tambah Produk */}
    <button
        type="button"
        onClick={openCreate}
        className="flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
    >
        <Plus size={18} />
        Tambah Produk
    </button>
</div>
      </div>

                  {/* FILTER KATEGORI */}
            <div className="mb-6">

                <div className="flex gap-3 overflow-x-auto pb-3">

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

                {/* TABEL */}
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Daftar Produk
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Data seluruh produk yang tersimpan.
                            </p>
                        </div>

                        <form
                            onSubmit={handleSearch}
                            className="flex w-full gap-2 sm:max-w-sm"
                        >
                            <div className="relative flex-1">
                                <Search
                                    size={17}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                    placeholder="Cari nama, kode, barcode..."
                                    className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                                />
                            </div>

                            <button
                                type="submit"
                                className="rounded-lg bg-gray-800 px-4 text-sm font-medium text-white hover:bg-gray-700"
                            >
                                Cari
                            </button>
                        </form>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[1000px] text-left text-sm">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                <tr>
                                    <th className="px-5 py-4">No</th>
                                    <th className="px-5 py-4">Produk</th>
                                    <th className="px-5 py-4">Kode</th>
                                    <th className="px-5 py-4">Barcode</th>
                                    <th className="px-5 py-4">Kategori</th>
                                    <th className="px-5 py-4">Stok</th>
                                    <th className="px-5 py-4">Harga Beli</th>
                                    <th className="px-5 py-4">Harga Jual</th>
                                    <th className="px-5 py-4">Satuan</th>
                                    <th className="px-5 py-4 text-center">Aksi</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {produks.data?.length > 0 ? (
                                    produks.data.map((produk, index) => (
                                        <tr
                                            key={produk.id}
                                            className="transition hover:bg-gray-50"
                                        >
                                            <td className="px-5 py-4 text-gray-500">
                                                {(produks.current_page - 1) *
                                                    produks.per_page +
                                                    index +
                                                    1}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    {produk.foto ? (
                                                        <img
                                                            src={`/storage/${produk.foto}`}
                                                            alt={produk.nama_produk}
                                                            className="h-11 w-11 rounded-lg border border-gray-200 object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-gray-400">
                                                            <ImageIcon size={20} />
                                                        </div>
                                                    )}

                                                    <span className="font-semibold text-gray-800">
                                                        {produk.nama_produk}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-gray-600">
                                                {produk.kode_produk}
                                            </td>

                                            <td className="px-5 py-4 text-gray-600">
                                                {produk.barcode || "-"}
                                            </td>

                                            <td className="px-5 py-4 text-gray-600">
                                                {kategoris.find(
                                                    (k) =>
                                                        String(k.id) ===
                                                        String(produk.id_kategori)
                                                )?.nama_kategori || "-"}
                                            </td>

                                            <td className="px-5 py-4 text-gray-600">
                                                {suppliers.find(
                                                    (s) =>
                                                        String(s.id) ===
                                                        String(produk.id_supplier)
                                                )?.nama_supplier || "-"}
                                            </td>

                                            <td className="px-5 py-4 text-gray-600">
                                                {rupiah(produk.harga_beli)}
                                            </td>

                                            <td className="px-5 py-4 font-medium text-gray-800">
                                                {rupiah(produk.harga_jual)}
                                            </td>

                                            <td className="px-5 py-4 text-gray-600">
                                                {produk.satuan}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-center gap-2">
                                                    <button
                                                        onClick={() =>
                                                            openEdit(produk)
                                                        }
                                                        title="Edit produk"
                                                        className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                                                    >
                                                        <Pencil size={16} />
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            setDeleteTarget(produk)
                                                        }
                                                        title="Hapus produk"
                                                        className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="10"
                                            className="px-5 py-12 text-center"
                                        >
                                            <Package
                                                size={35}
                                                className="mx-auto mb-3 text-gray-300"
                                            />
                                            <p className="font-medium text-gray-600">
                                                Produk tidak ditemukan
                                            </p>
                                            <p className="mt-1 text-xs text-gray-400">
                                                Tambahkan produk atau ubah kata
                                                kunci pencarian.
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* PAGINATION */}
                    <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 p-4 sm:flex-row">
                        <p className="text-xs text-gray-500">
                            Menampilkan {produks.from || 0} -{" "}
                            {produks.to || 0} dari {produks.total || 0} produk
                        </p>

                        <div className="flex items-center gap-1">
                            {produks.links?.map((link, index) => {
                                const label = link.label
                                    .replace("&laquo;", "")
                                    .replace("&raquo;", "")
                                    .replace("Previous", "Sebelumnya")
                                    .replace("Next", "Berikutnya");

                                return link.url ? (
                                    <Link
                                        key={index}
                                        href={link.url}
                                        preserveScroll
                                        className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                                            link.active
                                                ? "bg-blue-500 text-white"
                                                : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                                        }`}
                                    >
                                        {label}
                                    </Link>
                                ) : (
                                    <span
                                        key={index}
                                        className="rounded-lg px-3 py-2 text-xs text-gray-300"
                                    >
                                        {label}
                                    </span>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* MODAL TAMBAH / EDIT */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                    <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl">
                        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
                            <div>
                                <h2 className="text-lg font-bold text-gray-800">
                                    {editing
                                        ? "Edit Produk"
                                        : "Tambah Produk"}
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Lengkapi informasi produk di bawah ini.
                                </p>
                            </div>

                            <button
                                onClick={closeModal}
                                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={submit}>
                            <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
                                {/* NAMA */}
                                <div className="sm:col-span-2">
                                    <label className={labelClass}>
                                        Nama Produk *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.nama_produk}
                                        onChange={(e) =>
                                            setData(
                                                "nama_produk",
                                                e.target.value
                                            )
                                        }
                                        className={inputClass}
                                        placeholder="Masukkan nama produk"
                                    />
                                    {errorText("nama_produk")}
                                </div>

                                <div>
    <label className={labelClass}>
        Kategori
    </label>

    <select
        value={data.id_kategori}
        onChange={(e) =>
            setData('id_kategori', e.target.value)
        }
        className={inputClass}
    >
        <option value="">Pilih Kategori</option>

        {kategoris.map((kategori) => (
            <option key={kategori.id} value={kategori.id}>
                {kategori.nama_kategori}
            </option>
        ))}
    </select>

    {errors.id_kategori && (
        <p className="text-red-500 text-sm">
            {errors.id_kategori}
        </p>
    )}
</div>

                                {/* KODE */}
                                <div>
                                    <label className={labelClass}>
                                        Kode Produk *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.kode_produk}
                                        onChange={(e) =>
                                            setData(
                                                "kode_produk",
                                                e.target.value
                                            )
                                        }
                                        className={inputClass}
                                        placeholder="Contoh: PRD001"
                                    />
                                    {errorText("kode_produk")}
                                </div>

                                {/* BARCODE */}
                                <div>
                                    <label className={labelClass}>
                                        Barcode
                                    </label>
                                    <input
                                        type="text"
                                        value={data.barcode}
                                        onChange={(e) =>
                                            setData("barcode", e.target.value)
                                        }
                                        className={inputClass}
                                        placeholder="Masukkan barcode"
                                    />
                                    {errorText("barcode")}
                                </div>

                                {/* HARGA BELI */}
                                <div>
                                    <label className={labelClass}>
                                        Harga Beli *
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={data.harga_beli}
                                        onChange={(e) =>
                                            setData(
                                                "harga_beli",
                                                e.target.value
                                            )
                                        }
                                        className={inputClass}
                                        placeholder="0"
                                    />
                                    {errorText("harga_beli")}
                                </div>

                                {/* HARGA JUAL */}
                                <div>
                                    <label className={labelClass}>
                                        Harga Jual *
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={data.harga_jual}
                                        onChange={(e) =>
                                            setData(
                                                "harga_jual",
                                                e.target.value
                                            )
                                        }
                                        className={inputClass}
                                        placeholder="0"
                                    />
                                    {errorText("harga_jual")}
                                </div>

                                {/* SATUAN */}
                                <div>
                                    <label className={labelClass}>
                                        Satuan *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.satuan}
                                        onChange={(e) =>
                                            setData("satuan", e.target.value)
                                        }
                                        className={inputClass}
                                        placeholder="Contoh: Pcs, Unit, Kg"
                                    />
                                    {errorText("satuan")}
                                </div>

                                {/* FOTO */}
                                <div>
                                    <label className={labelClass}>
                                        Foto Produk
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={(e) =>
                                            setData(
                                                "foto",
                                                e.target.files[0] || null
                                            )
                                        }
                                        className="w-full rounded-lg border border-gray-300 bg-white text-xs text-gray-600 file:mr-3 file:border-0 file:bg-gray-100 file:px-3 file:py-2.5 file:font-medium hover:file:bg-gray-200"
                                    />
                                    {editing?.foto && (
                                        <p className="mt-1 text-xs text-gray-500">
                                            Foto lama tetap digunakan jika
                                            tidak memilih foto baru.
                                        </p>
                                    )}
                                    {errorText("foto")}
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 border-t border-gray-100 bg-gray-50 px-6 py-4">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100"
                                >
                                    Batal
                                </button>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing
                                        ? "Menyimpan..."
                                        : editing
                                          ? "Simpan Perubahan"
                                          : "Simpan Produk"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* MODAL KONFIRMASI HAPUS */}
            {deleteTarget && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                            <AlertCircle size={26} />
                        </div>

                        <h2 className="text-center text-lg font-bold text-gray-800">
                            Hapus Produk?
                        </h2>

                        <p className="mt-2 text-center text-sm text-gray-500">
                            Apakah kamu yakin ingin menghapus{" "}
                            <span className="font-semibold text-gray-800">
                                {deleteTarget.nama_produk}
                            </span>
                            ? Data yang dihapus tidak dapat dikembalikan.
                        </p>

                        <div className="mt-6 flex gap-3">
                            <button
                                onClick={() => setDeleteTarget(null)}
                                className="flex-1 rounded-lg border border-gray-300 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                            >
                                Batal
                            </button>

                            <button
                                onClick={deleteProduk}
                                className="flex-1 rounded-lg bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                            >
                                Ya, Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}


{/* MODAL KELOLA KATEGORI */}
{showKategori && (
    <div className="fixed inset-0 z-[60] flex items-center
    justify-center bg-black/30 p-4">

        <div className="w-full max-w-lg rounded-2xl
        bg-white p-6 shadow-xl">

            {/* HEADER */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                        Kelola Kategori
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Tambah dan atur kategori produk.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => {
                        setShowKategori(false);
                        setEditKategori(null);
                        resetKategori();
                        clearKategoriErrors();
                    }}
                    className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                >
                    <X size={19} />
                </button>
            </div>

            {/* FORM KATEGORI */}
            <form onSubmit={submitKategori} className="mb-7">
                <label className={labelClass}>
                    Nama Kategori
                </label>

                <div className="flex gap-2">
                    <input
                        type="text"
                        value={kategoriData.nama_kategori}
                        onChange={(e) =>
                            setKategoriData(
                                "nama_kategori",
                                e.target.value
                            )
                        }
                        placeholder="Contoh: Elektronik"
                        className={inputClass}
                    />

                    <button
                        type="submit"
                        disabled={kategoriProcessing}
                        className="shrink-0 rounded-lg bg-gray-900
                        px-4 text-sm font-medium text-white
                        hover:bg-gray-700 disabled:opacity-50"
                    >
                        {kategoriProcessing
                            ? "..."
                            : editKategori ? "Update" : "Tambah"}
                    </button>
                </div>

                {kategoriErrors.nama_kategori && (
                    <p className="mt-2 text-xs text-red-500">
                        {kategoriErrors.nama_kategori}
                    </p>
                )}

                {editKategori && (
                    <button
                        type="button"
                        onClick={openCreateKategori}
                        className="mt-2 text-xs text-gray-500 hover:text-gray-900"
                    >
                        Batal edit
                    </button>
                )}
            </form>

            {/* DAFTAR TAG */}
            <div className="border-t border-gray-100 pt-5">

                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-800">
                        Daftar Kategori
                    </h3>

                    <span className="text-xs text-gray-400">
                        {kategoris.length} kategori
                    </span>
                </div>

                <div className="flex max-h-64 flex-wrap gap-2 overflow-y-auto">

                    {kategoris.length > 0 ? (
                        kategoris.map((kategori) => (
                            <div
                                key={kategori.id}
                                className="group flex items-center gap-2
                                rounded-full border border-gray-200
                                bg-white py-2 pl-3 pr-2 transition
                                hover:border-gray-400 hover:bg-gray-50"
                            >
                                <span className="text-sm text-gray-700">
                                    {kategori.nama_kategori}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => openEditKategori(kategori)}
                                    className="rounded-full p-1 text-gray-400
                                    hover:bg-gray-200 hover:text-gray-900"
                                    title="Edit kategori"
                                >
                                    <Pencil size={13} />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => deleteKategori(kategori.id)}
                                    className="rounded-full p-1 text-gray-400
                                    hover:bg-red-100 hover:text-red-600"
                                    title="Hapus kategori"
                                >
                                    <Trash2 size={13} />
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="py-5 text-sm text-gray-400">
                            Belum ada kategori.
                        </p>
                    )}

                </div>
            </div>

        </div>
    </div>
)}

        </AdminLayout>
    );
}
