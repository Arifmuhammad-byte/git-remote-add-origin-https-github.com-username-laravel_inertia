import { Link } from '@inertiajs/react';

export default function MainLayout({ children }) {
    return (
        <div className="min-h-screen bg-[#f5f7fa]">

            {/* Navbar */}
            <nav className="bg-white border-b border-gray-100">

                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                    {/* Logo */}
                    <h1 className="text-lg font-bold text-blue-600 tracking-tight">
                        Laravel X React
                    </h1>

                    {/* Menu */}
                    <div className="flex items-center gap-6 text-sm font-medium">

                        <Link
                            href="/"
                            className="text-gray-600 hover:text-blue-600 transition"
                        >
                            Home
                        </Link>

                        <Link
                            href="/todos"
                            className="text-gray-600 hover:text-blue-600 transition"
                        >
                            Todos
                        </Link>

                    </div>

                </div>

            </nav>

            {/* Content */}
            <main className="max-w-7xl mx-auto p-4">

                {children}

            </main>

        </div>
    );
}