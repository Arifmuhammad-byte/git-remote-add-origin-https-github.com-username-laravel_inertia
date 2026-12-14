<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\Pengguna;
use Inertia\Inertia;

class AuthController extends Controller
{
    // Halaman Login
    public function loginPage()
    {
        if (Auth::guard('pengguna')->check()) {
            $user = Auth::guard('pengguna')->user();

            if ($user->role === 'admin') {
                return redirect('/admin/manajemen-produk');
            }

            return redirect('/staff/dashboard');
        }

        return Inertia::render('Home');
    }

    // Proses Login
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $pengguna = Pengguna::where('email', $request->email)->first();

        if (
            !$pengguna ||
            !Hash::check($request->password, $pengguna->password)
        ) {
            return back()->withErrors([
                'email' => 'Email atau password salah.',
            ])->onlyInput('email');
        }

        // Regenerasi session
        $request->session()->regenerate();

        // Login menggunakan guard pengguna
        Auth::guard('pengguna')->login($pengguna);

        // Redirect berdasarkan role
        if ($pengguna->role === 'admin') {
            return redirect('/admin/manajemen-produk');
        }

        return redirect('/staff/dashboard');
    }

    // Dashboard Admin
    public function dashboard()
    {
        if (!Auth::guard('pengguna')->check()) {
            return redirect('/');
        }

        if (Auth::guard('pengguna')->user()->role !== 'admin') {
            abort(403, 'Anda tidak memiliki akses.');
        }

        return Inertia::render('Admin/Manajemen_Produk');
    }

    // Logout
    public function logout(Request $request)
    {
        Auth::guard('pengguna')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
