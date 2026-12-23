
import React, { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import  {Toaster} from 'react-hot-toast';

const menuGroups = [
    {
        title: "MENU UTAMA",
        items: [
            {
                label: "Dashboard",
                href: "/admin/dashboard",
                icon: "dashboard",
            },
        ],
    },
    {
        title: "DATA MASTER",
        items: [
            {
                label: "Manajemen Produk",
                href: "/admin/manajemen-produk",
                icon: "package",
            },
            {
                label: "Manajemen Kasir",
                href: "/admin/manajemen-kasir",
                icon: "users",
            },
        ],
    },
    {
        title: "TRANSAKSI",
        items: [
            {
                label: "Pembelian",
                href: "/admin/pembelian",
                icon: "shopping-cart",
            },
            {
                label: "Riwayat Pembelian",
                href: "/admin/riwayat-pembelian",
                icon: "receipt",
            },
            {
                label: "Riwayat Penjualan",
                href: "/admin/riwayat-penjualan",
                icon: "receipt",
            },
        ],
    },
    {
        title: "LAPORAN",
        items: [
            {
                label: "Laporan",
                href: "/admin/laporan",
                icon: "chart",
            },
        ],
    },
];

function Icon({ name, size = 20, className = "" }) {
    const icons = {
        dashboard: (
            <>
                <rect x="3" y="3" width="8" height="8" rx="2" />
                <rect x="13" y="3" width="8" height="5" rx="2" />
                <rect x="13" y="10" width="8" height="11" rx="2" />
                <rect x="3" y="13" width="8" height="8" rx="2" />
            </>
        ),
        settings: (
             <>
        <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
        <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7
                 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7
                 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7
                 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7
                 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" />
            </>
        ),
        package: (
            <>
                <path d="m12 3 9 5-9 5-9-5 9-5Z" />
                <path d="m3 8 9 5 9-5" />
                <path d="M12 13v8" />
                <path d="m3 8v9l9 5 9-5V8" />
            </>
        ),
        grid: (
            <>
                <rect x="3" y="3" width="8" height="8" rx="2" />
                <rect x="13" y="3" width="8" height="8" rx="2" />
                <rect x="3" y="13" width="8" height="8" rx="2" />
                <rect x="13" y="13" width="8" height="8" rx="2" />
            </>
        ),
        users: (
            <>
                <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </>
        ),
        "shopping-cart": (
            <>
                <circle cx="9" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2 3h2l2.5 12h12l3-9H5" />
            </>
        ),
        receipt: (
            <>
                <path d="M4 3h16v18l-3-2-3 2-3-2-3 2-4-2V3Z" />
                <path d="M8 8h8M8 12h8M8 16h4" />
            </>
        ),
        chart: (
            <>
                <path d="M3 3v18h18" />
                <path d="m7 14 4-4 4 3 6-7" />
            </>
        ),
        menu: (
            <>
                <path d="M4 6h16M4 12h16M4 18h16" />
            </>
        ),
        close: (
            <>
                <path d="m18 6-12 12M6 6l12 12" />
            </>
        ),
        bell: (
            <>
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                <path d="M10 21h4" />
            </>
        ),
        chevron: <path d="m9 18 6-6-6-6" />,
    };

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {icons[name]}
        </svg>
    );
}

export default function AdminLayout({ children }) {
    const { url, props } = usePage();

    // Ambil data dari database MySQL
    const pengaturan = props.pengaturan || {};

    const nama_toko = pengaturan.nama_toko || "Nama Toko";
    const logo_toko = pengaturan.logo_toko || null;

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [currentTime, setCurrentTime] = useState("");

    const user = props.auth?.user;

    useEffect(() => {
        const updateClock = () => {
            setCurrentTime(
                new Intl.DateTimeFormat("id-ID", {
                    timeZone: "Asia/Jakarta",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                }).format(new Date())
            );
        };

        updateClock();
        const timer = setInterval(updateClock, 1000);

        return () => clearInterval(timer);
    }, []);

    const isActive = (href) => {
        return url === href || url.startsWith(href + "/");
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* SIDEBAR */}
            <aside
             className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-slate-200 bg-white transition-all duration-300 ${
             sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
             }`}
               >
                {/* Logo */}
                <div className="flex h-[88px] items-center justify-between border-b border-slate-100 px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                         {logo_toko ? (
                         <img
                           src={logo_toko}
                            alt="Logo Toko"
                             className="h-full w-full object-cover"
                            />
                           ) : (
                         <Icon name="package" size={23} />
                          )}
                   </div>

               <div>
                <h1 className="text-base font-bold tracking-tight text-slate-900">
                 {nama_toko}
                   </h1>
                    <p className="text-xs text-slate-400">
                     Management System
                    </p>
                     </div>
                    </div>

                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
                    >
                        <Icon name="close" />
                    </button>
                </div>

                {/* Navigation */}
               <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-7">
             {menuGroups.map((group) => (
        <div key={group.title}>
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.15em] text-slate-400">
                {group.title}
            </p>

            <div className="space-y-1">
                {group.items.map((item) => {
                    const active = isActive(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            preserveScroll
                            className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                                active
                                    ? "bg-indigo-50 text-indigo-700"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                            }`}
                        >
                            <span
                                className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                                    active
                                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                                        : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                                }`}
                            >
                                <Icon name={item.icon} size={18} />
                            </span>

                            <span className="flex-1">
                                {item.label}
                            </span>

                            {active && (
                                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                            )}
                        </Link>
                    );
                })}
            </div>
        </div>
    ))}
</nav>

                {/* Sidebar Footer */}
                <div className="border-t border-slate-100 p-4">
                    <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-xs font-semibold text-slate-700">
                            Administrator Panel
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">
                            Sistem manajemen toko
                        </p>
                    </div>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <div className={`min-h-screen transition-all duration-300 ${
              sidebarOpen ? "lg:pl-[270px]" : "lg:pl-0"
                }`}
                 >
                {/* TOPBAR */}
                <header className="sticky top-0 z-30 flex h-[88px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:px-7 lg:px-9">
                    <div className="flex items-center gap-4">
                       <button
                        type="button"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                        >
                       <Icon name="menu" size={21} />
                     </button>

                        <div className="hidden sm:block">
                            <p className="text-sm font-semibold text-slate-800">
                                Administrator
                            </p>
                            <p className="text-xs text-slate-400">
                                Kelola aktivitas toko Anda
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-6">
                        {/* Clock */}
                        <div className="hidden text-right sm:block">
                            <p className="text-sm font-bold tabular-nums text-slate-800">
                                {currentTime || "--:--:--"} WIB
                            </p>
                            <p className="text-[11px] text-slate-400">
                                Waktu Indonesia Barat
                            </p>
                        </div>

                        <div className="hidden h-9 w-px bg-slate-200 sm:block" />

                       {/* Pengaturan Toko */}
                   <Link
                  href= "/admin/pengaturan-toko"
                 className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
                 aria-label="Pengaturan Toko"
                 title="Pengaturan Toko"
                  >
                  <Icon name="settings" size={20} />
                   </Link>

                        {/* Profile */}
                        <div className="flex items-center gap-3">
                            <div className="hidden text-right sm:block">
                                <p className="text-sm font-semibold text-slate-800">
                                    {user?.name || "Administrator"}
                                </p>
                                <p className="text-xs text-slate-400">
                                    Admin
                                </p>
                            </div>

                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700 ring-2 ring-indigo-50">
                                {user?.name
                                    ? user.name.charAt(0).toUpperCase()
                                    : "A"}
                            </div>
                        </div>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <main className="p-4 sm:p-7 lg:p-9">
                    <div className="min-h-[calc(100vh-140px)]">
                        {children}
                    </div>
                </main>
               
                {/* notifikasi */}
                <Toaster
                    position="top-center"
                    reverseOrder={false}
                    toastOptions={{
                        duration: 3000,
                        style: {
                            background: "#ffffff",
                            color: "#1f2937",
                            border: "1px solid #bbf7d0",
                            borderRadius: "14px",
                            padding: "14px 20px",
                            fontSize: "14px",
                            fontWeight: "500",
                            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.10)",
                            minWidth: "280px",
                            maxWidth: "420px",
                        },
                        success: {
                            iconTheme: {
                                primary: "#16a34a",
                                secondary: "#ffffff",
                            },
                        },
                        error: {
                            iconTheme: {
                                primary: "#dc2626",
                                secondary: "#ffffff",
                            },
                        },
                    }}
                />

            </div>
        </div>
    );
}
