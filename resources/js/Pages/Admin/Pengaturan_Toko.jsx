import React, { useEffect, useState } from 'react';
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, usePage } from '@inertiajs/react';
import { router, useForm } from '@inertiajs/react';
import {
    Store,
    Plus,
    Pencil,
    Trash2,
    Upload,
    X,
    Save,
    Phone,
    MapPin,
    Image as ImageIcon,
} from 'lucide-react';

export default function PengaturanToko({ pengaturans = [] }) {
    const [editing, setEditing] = useState(null);
    const [preview, setPreview] = useState(null);
    const [message, setMessage] = useState('');
    const { pengaturan } = usePage().props;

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
        nama_toko: '',
        alamat_toko: '',
        telepon_toko: '',
        logo_toko: null,
    });

    // Preview logo
    useEffect(() => {
        if (data.logo_toko instanceof File) {
            const objectUrl = URL.createObjectURL(data.logo_toko);
            setPreview(objectUrl);

            return () => URL.revokeObjectURL(objectUrl);
        }

        setPreview(
            editing?.logo_toko
                ? `/storage/${editing.logo_toko}`
                : null
        );
    }, [data.logo_toko, editing]);

    // Reset form
    const resetForm = () => {
        reset();
        clearErrors();
        setEditing(null);
        setPreview(null);
    };

    // CREATE
    const handleSubmit = (e) => {
        e.preventDefault();

        setMessage('');

        if (editing) {
            // UPDATE
            transform((formData) => ({
                ...formData,
                _method: 'put',
            })).post(`/admin/pengaturan-toko/${editing.id}`, {
                forceFormData: true,
                onSuccess: () => {
                    resetForm();
                    setMessage('Pengaturan toko berhasil diperbarui.');
                },
            });
        } else {
            // CREATE
            post('/admin/pengaturan-toko', {
                forceFormData: true,
                onSuccess: () => {
                    resetForm();
                    setMessage('Pengaturan toko berhasil ditambahkan.');
                },
            });
        }
    };

    // EDIT
    const handleEdit = (pengaturan) => {
        setEditing(pengaturan);
        clearErrors();

        setData({
            nama_toko: pengaturan.nama_toko || '',
            alamat_toko: pengaturan.alamat_toko || '',
            telepon_toko: pengaturan.telepon_toko || '',
            logo_toko: null,
        });

        setMessage('');
    };

    // DELETE
    const handleDelete = (id) => {
        if (confirm('Apakah kamu yakin ingin menghapus pengaturan toko ini?')) {
            router.delete(`/admin/pengaturan-toko/${id}`, {
                onSuccess: () => {
                    setMessage('Pengaturan toko berhasil dihapus.');
                },
            });
        }
    };

    return (
        <AdminLayout>
        <div className="min-h-screen bg-gray-50 p-6">

            {/* HEADER */}
            <div className="mb-8">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue-100 p-3">
                        <Store className="h-7 w-7 text-blue-600" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Pengaturan Toko
                        </h1>
                        <p className="text-sm text-gray-500">
                            Kelola informasi dan identitas toko kamu.
                        </p>
                    </div>
                </div>
            </div>

            {/* NOTIFICATION */}
            {message && (
                <div className="mb-5 flex items-center justify-between rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                    {message}
                    <button onClick={() => setMessage('')}>
                        <X size={18} />
                    </button>
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                {/* FORM */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-1">

                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="font-semibold text-gray-800">
                            {editing ? 'Edit Pengaturan' : 'Update Profil Toko'}
                        </h2>

                        {editing && (
                            <button
                                onClick={resetForm}
                                className="text-sm text-red-500 hover:text-red-700"
                            >
                                Batal
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* NAMA TOKO */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Nama Toko
                            </label>

                            <input
                                type="text"
                                value={data.nama_toko}
                                onChange={(e) =>
                                    setData('nama_toko', e.target.value)
                                }
                                placeholder="Masukkan nama toko"
                                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            {errors.nama_toko && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.nama_toko}
                                </p>
                            )}
                        </div>

                        {/* ALAMAT TOKO */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Alamat Toko
                            </label>

                            <textarea
                                rows="3"
                                value={data.alamat_toko}
                                onChange={(e) =>
                                    setData('alamat_toko', e.target.value)
                                }
                                placeholder="Masukkan alamat toko"
                                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            {errors.alamat_toko && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.alamat_toko}
                                </p>
                            )}
                        </div>

                        {/* TELEPON */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Nomor Telepon
                            </label>

                            <input
                                type="text"
                                value={data.telepon_toko}
                                onChange={(e) =>
                                    setData('telepon_toko', e.target.value)
                                }
                                placeholder="08xxxxxxxxxx"
                                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            {errors.telepon_toko && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.telepon_toko}
                                </p>
                            )}
                        </div>

                        {/* LOGO */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Logo Toko
                            </label>

                            <div className="rounded-lg border-2 border-dashed border-gray-300 p-4 text-center">

                                {preview ? (
                                    <img
                                        src={preview}
                                        alt="Preview Logo"
                                        className="mx-auto mb-3 h-24 w-24 rounded-lg object-contain"
                                    />
                                ) : (
                                    <ImageIcon className="mx-auto mb-3 h-12 w-12 text-gray-400" />
                                )}

                                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100">
                                    <Upload size={16} />
                                    Pilih Logo

                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) =>
                                            setData(
                                                'logo_toko',
                                                e.target.files[0] || null
                                            )
                                        }
                                    />
                                </label>

                                <p className="mt-2 text-xs text-gray-400">
                                    JPG, PNG, WEBP (Maksimal 2 MB)
                                </p>
                            </div>

                            {errors.logo_toko && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.logo_toko}
                                </p>
                            )}
                        </div>

                        {/* BUTTON */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Save size={18} />
                            {processing
                                ? 'Menyimpan...'
                                : editing
                                    ? 'Simpan Perubahan'
                                    : 'Update Profil'}
                        </button>

                    </form>
                </div>

              {/* DATA PENGATURAN */}
<div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">

    <div className="mb-6">
        <h2 className="font-semibold text-gray-800">
            Profil Toko
        </h2>
        <p className="mt-1 text-sm text-gray-500">
            Informasi profil toko yang tersimpan.
        </p>
    </div>

   
{pengaturans ? (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        {/* HEADER */}
        <div className="relative bg-gradient-to-r from-white-600 to-indigo-600 px-6 py-8">
            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
            <div className="absolute -bottom-16 right-32 h-40 w-40 rounded-full bg-white/10" />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">

                {/* LOGO */}
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white/30 bg-white shadow-lg">
                    {pengaturans.logo_toko ? (
                        <img
                            src={pengaturans.logo_toko.startsWith('http')
                                ? pengaturans.logo_toko
                                : `/storage/${pengaturans.logo_toko}`}
                            alt={pengaturans.nama_toko || "Logo Toko"}
                            className="h-full w-full object-contain"
                        />
                    ) : (
                        <Store className="h-11 w-11 text-blue-500" />
                    )}
                </div>

                {/* NAMA TOKO */}
                <div className="min-w-0">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white">
                        Profil Toko
                    </span>

                    <h3 className="mt-3 text-2xl font-bold text-white">
                        {pengaturans.nama_toko || "Nama Toko"}
                    </h3>

                    <p className="mt-1 text-sm text-blue-100">
                        Informasi identitas dan kontak toko
                    </p>
                </div>
            </div>
        </div>

        {/* INFORMASI TOKO */}
        <div className="p-6">

            <div className="mb-5 flex items-center justify-between">
                <div>
                    <h4 className="text-base font-bold text-gray-800">
                        Informasi Toko
                    </h4>
                    <p className="mt-1 text-xs text-gray-400">
                        Detail informasi profil toko
                    </p>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
                    Aktif
                </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                {/* NAMA TOKO */}
                <div className="flex items-start gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-4 transition hover:border-blue-200">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                        <Store className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Nama Toko
                        </p>
                        <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                            {pengaturans.nama_toko || "-"}
                        </p>
                    </div>
                </div>

                {/* TELEPON */}
                <div className="flex items-start gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-4 transition hover:border-green-200">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600">
                        <Phone className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Nomor Telepon
                        </p>
                        <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                            {pengaturans.telepon_toko || "-"}
                        </p>
                    </div>
                </div>

                {/* ALAMAT */}
                <div className="flex items-start gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-4 transition hover:border-orange-200 md:col-span-2">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                        <MapPin className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                            Alamat Toko
                        </p>
                        <p className="mt-1 break-words text-sm font-semibold leading-relaxed text-gray-800">
                            {pengaturans.alamat_toko || "-"}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    </div>
) : (
    /* EMPTY STATE */
    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-white px-6 py-16 text-center">

        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50">
            <Store className="h-10 w-10 text-blue-500" />
        </div>

        <h3 className="text-lg font-bold text-gray-800">
            Profil Toko Belum Tersedia
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-400">
            Belum ada informasi toko yang tersimpan.
            Silakan tambahkan informasi toko untuk menampilkan identitas bisnis.
        </p>
    </div>

 )}

</div>
            </div>
        </div>
        </AdminLayout>
    );
}
