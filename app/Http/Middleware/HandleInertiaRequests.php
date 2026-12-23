<?php

namespace App\Http\Middleware;

use App\Models\Pengaturan;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Illuminate\Support\Facades\Storage;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */

    
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
   
    public function share(Request $request): array
    {
    return array_merge(parent::share($request), [
        'auth' => [
            'user' => $request->user(),
        ],

        'pengaturan' => function () {
             $pengaturan = Pengaturan::latest()->first();

            if (!$pengaturan) {
                return null;
            }

            return [
                'id' => $pengaturan->id,
                'nama_toko' => $pengaturan->nama_toko,
                'alamat_toko' => $pengaturan->alamat_toko,
                'logo_toko' => $pengaturan->logo_toko
                    ? Storage::url($pengaturan->logo_toko)
                    : null,
                'telepon_toko' => $pengaturan->telepon_toko,
            ];
        },
    ]);
    }

}
