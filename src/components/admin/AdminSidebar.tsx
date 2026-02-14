'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Repeat, ClipboardList, Users, LogOut, ShieldCheck, Menu, X } from 'lucide-react';
import clsx from 'clsx';

const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { href: '/admin/cycles', label: 'Ciclos de Venda', icon: Repeat },
    { href: '/admin/orders', label: 'Pedidos & Picking', icon: ClipboardList },
    { href: '/admin/producers', label: 'Produtores', icon: Users },
];

export function AdminSidebar() {
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <>
            {/* Mobile Header */}
            <header className="md:hidden bg-[#1a3a3d] text-white border-b border-white/10 p-4 flex items-center justify-between sticky top-0 z-40">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-[family-name:var(--font-playfair)] text-lg font-bold">
                        Admin
                    </span>
                </div>
                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="p-2 -mr-2 text-white/80 hover:text-white"
                    aria-label="Menu"
                >
                    <Menu size={24} />
                </button>
            </header>

            {/* Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={clsx(
                    'fixed md:sticky top-0 h-screen w-64 bg-[#1a3a3d] text-white border-r border-white/5 flex flex-col z-50 transition-transform duration-300 ease-in-out md:translate-x-0',
                    isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                )}
            >
                <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center">
                    <div>
                        <div className="flex items-center gap-2.5 mb-1">
                            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                                <ShieldCheck className="w-4 h-4 text-[#4fd1c5]" />
                            </div>
                            <h1 className="font-[family-name:var(--font-playfair)] text-lg font-bold tracking-wide">
                                Admin
                            </h1>
                        </div>
                        <p className="text-xs text-white/50 ml-[2.625rem]">Morere.prod</p>
                    </div>
                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="md:hidden p-1 text-white/50 hover:text-white"
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
                    {navItems.map(({ href, label, icon: Icon, exact }) => {
                        const isActive = exact ? pathname === href : pathname.startsWith(href);
                        return (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setIsSidebarOpen(false)}
                                className={clsx(
                                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                                    isActive
                                        ? 'bg-[#4fd1c5]/10 text-[#4fd1c5]'
                                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                                )}
                            >
                                <Icon size={18} />
                                <span>{label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-3 border-t border-white/10 mt-auto">
                    <Link href="/" className="flex items-center gap-3 px-3 py-2.5 text-sm text-red-400 hover:bg-red-400/10 rounded-lg transition-colors font-medium">
                        <LogOut size={18} />
                        <span>Sair do Admin</span>
                    </Link>
                </div>
            </aside>
        </>
    );
}
