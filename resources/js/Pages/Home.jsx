import { Head, useForm } from '@inertiajs/react';

import {
    UserIcon,
    EnvelopeIcon,
    LockClosedIcon,
} from '@heroicons/react/24/outline';

export default function Home() {

    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <>
            <Head title="Login Staff" />

            <div className="h-screen overflow-hidden flex bg-white">

                {/* LEFT SIDE */}
                <div className="hidden lg:flex w-1/2 bg-[#f8fafc] items-center justify-center relative overflow-hidden">

                    {/* Background Shape */}
                    <div className="absolute w-[500px] h-[500px] bg-blue-100 rotate-45 opacity-40"></div>

                    <div className="relative z-10 text-center px-10">

                        <div className="flex justify-center mb-6">

                            <div className="w-20 h-20 bg-blue-600 flex items-center justify-center shadow-2xl">

                                <UserIcon className="w-10 h-10 text-white" />

                            </div>

                        </div>

                        <h1 className="text-4xl font-bold text-gray-800 mb-3">
                            Staff Portal
                        </h1>

                        <p className="text-gray-500 text-base leading-relaxed max-w-md">
                            Sistem Login Staff modern menggunakan
                            Laravel, Inertia React dan Tailwind CSS 4.
                        </p>

                    </div>

                </div>

                {/* RIGHT SIDE */}
                <div className="w-full lg:w-1/2 bg-blue-600 flex items-center justify-center p-4">

                    {/* Login Box */}
                    <div className="w-full max-w-sm bg-white/10 backdrop-blur-xl p-7 shadow-2xl">

                        {/* Logo */}
                        <div className="text-center mb-8">

                            <div className="flex justify-center mb-4">

                                <div className="w-14 h-14 bg-white/20 flex items-center justify-center">

                                    <UserIcon className="w-7 h-7 text-white" />

                                </div>

                            </div>

                            <h2 className="text-2xl font-bold text-white mb-1">
                                Login Staff
                            </h2>

                            <p className="text-blue-100 text-sm">
                                Silahkan masuk untuk melanjutkan
                            </p>

                        </div>

                        {/* Form */}
                        <form
                            className="space-y-4"
                            onSubmit={submit}
                        >

                            {/* Email */}
                            <div>

                                <label className="block text-sm text-blue-100 mb-2">
                                    Email
                                </label>

                                <div className="flex items-center bg-white/10 px-3 py-3">

                                    <EnvelopeIcon className="w-5 h-5 text-white mr-3" />

                                    <input
                                        type="email"
                                        placeholder="Masukkan email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        className="w-full bg-transparent outline-none text-white placeholder:text-blue-100"
                                    />

                                </div>

                                {errors.email && (
                                    <div className="text-red-200 text-sm mt-1">
                                        {errors.email}
                                    </div>
                                )}

                            </div>

                            {/* Password */}
                            <div>

                                <label className="block text-sm text-blue-100 mb-2">
                                    Password
                                </label>

                                <div className="flex items-center bg-white/10 px-3 py-3">

                                    <LockClosedIcon className="w-5 h-5 text-white mr-3" />

                                    <input
                                        type="password"
                                        placeholder="Masukkan password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        className="w-full bg-transparent outline-none text-white placeholder:text-blue-100"
                                    />

                                </div>

                                {errors.password && (
                                    <div className="text-red-200 text-sm mt-1">
                                        {errors.password}
                                    </div>
                                )}

                            </div>

                            {/* Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full bg-white text-blue-600 py-3 font-semibold hover:bg-blue-50 transition-all duration-300 disabled:opacity-70"
                            >
                                {processing ? 'Loading...' : 'LOGIN'}
                            </button>

                        </form>

                        {/* Footer */}
                        <div className="mt-6 text-center text-xs text-blue-100">
                            Laravel • Inertia React • Tailwind CSS 4
                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}

Home.layout = page => page;