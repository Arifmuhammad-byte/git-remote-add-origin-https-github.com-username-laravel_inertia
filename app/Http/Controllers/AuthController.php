<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\Pengguna;
use Inertia\Inertia;

class AuthController extends Controller
{
    // Menampilkan halaman login
    public function loginPage()
    {
        // Jika sudah login, arahkan berdasarkan role
        if (Auth::guard('pengguna')->check()) {

            $user = Auth::guard('pengguna')->user();

            if ($user->role === 'admin') {
                return redirect()->route('admin.manajemen-produk');
            }

            if ($user->role === 'staff') {
                return redirect()->route('staff.dashboard');
            }
        }

        // Menampilkan Pages/Home.jsx
        return Inertia::render('Home');
    }


    // Proses login
    public function login(Request $request)
    {
        // Validasi input
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ], [
            'email.required' => 'Email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'password.required' => 'Password wajib diisi.',
        ]);

        // Cari pengguna berdasarkan email
        $pengguna = Pengguna::where('email', $request->email)->first();

        // Periksa email dan password
        if (
            !$pengguna ||
            !Hash::check($request->password, $pengguna->password)
        ) {
            return back()->withErrors([
                'email' => 'Email atau password salah.',
            ])->onlyInput('email');
        }

        // Login menggunakan guard pengguna
        Auth::guard('pengguna')->login($pengguna);

        // Regenerasi session
        $request->session()->regenerate();

        // Redirect berdasarkan role
        if ($pengguna->role === 'admin') {
            return redirect()->route('admin.manajemen-produk');
        }

        if ($pengguna->role === 'staff') {
            return redirect()->route('staff.dashboard');
        }

        // Jika role tidak dikenali
        Auth::guard('pengguna')->logout();

        return back()->withErrors([
            'email' => 'Role pengguna tidak dikenali.',
        ]);
    }


    // Logout
    public function logout(Request $request)
    {
        Auth::guard('pengguna')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }
}
