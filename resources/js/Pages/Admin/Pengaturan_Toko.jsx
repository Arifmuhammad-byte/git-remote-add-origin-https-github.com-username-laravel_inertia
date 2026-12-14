
import React, { useEffect, useState } from 'react';
import AdminLayout from "@/Layouts/AdminLayout";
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
                            {editing ? 'Edit Pengaturan' : 'Tambah Pengaturan'}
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
                                    : 'Simpan Pengaturan'}
                        </button>

                    </form>
                </div>

                {/* DATA PENGATURAN */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">

                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Informasi Toko
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Daftar pengaturan toko yang tersimpan.
                            </p>
                        </div>

                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                            {pengaturans.length} Data
                        </span>
                    </div>

                    {pengaturans.length > 0 ? (
                        <div className="space-y-4">

                            {pengaturans.map((item) => (
                                <div
                                    key={item.id}
                                    className="rounded-xl border border-gray-200 p-5 transition hover:border-blue-300"
                                >
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">

                                        {/* LOGO TOKO */}
                                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gray-50">
                                            {item.logo_toko ? (
                                                <img
                                                    src={`/storage/${item.logo_toko}`}
                                                    alt={item.nama_toko}
                                                    className="h-full w-full rounded-xl object-contain"
                                                />
                                            ) : (
                                                <Store className="h-9 w-9 text-gray-400" />
                                            )}
                                        </div>

                                        {/* INFORMASI */}
                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-lg font-bold text-gray-800">
                                                {item.nama_toko}
                                            </h3>

                                            <div className="mt-3 space-y-2 text-sm text-gray-600">
                                                <p className="flex items-start gap-2">
                                                    <MapPin size={17} className="shrink-0 text-gray-400" />
                                                    {item.alamat_toko}
                                                </p>

                                                <p className="flex items-center gap-2">
                                                    <Phone size={16} className="text-gray-400" />
                                                    {item.telepon_toko}
                                                </p>
                                            </div>
                                        </div>

                                        {/* ACTION */}
                                        <div className="flex shrink-0 gap-2">
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm font-medium text-amber-600 hover:bg-amber-100"
                                            >
                                                <Pencil size={16} />
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                                            >
                                                <Trash2 size={16} />
                                                Hapus
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            ))}

                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-16 text-center">
                            <Store className="mb-4 h-14 w-14 text-gray-300" />

                            <h3 className="font-semibold text-gray-700">
                                Belum Ada Pengaturan Toko
                            </h3>

                            <p className="mt-2 text-sm text-gray-400">
                                Silakan tambahkan informasi toko melalui form.
                            </p>
                        </div>
                    )}

                </div>
            </div>
        </div>
        </AdminLayout>
    );
}
