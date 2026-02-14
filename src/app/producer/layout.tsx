'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Home, Package, CalendarCheck, ClipboardList, LogOut, Leaf, Menu, X, DollarSign } from 'lucide-react';
import clsx from 'clsx';

const navItems = [
    { href: '/producer', label: 'Início', icon: Home, exact: true },
    { href: '/producer/products', label: 'Meus Produtos', icon: Package },
    { href: '/producer/availability', label: 'Disponibilidade', icon: CalendarCheck },
    { href: '/producer/orders', label: 'Pedidos (Colheita)', icon: ClipboardList },
    { href: '/producer/financial', label: 'Financeiro', icon: DollarSign },
];

export default function ProducerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-[var(--color-bg)] flex flex-col md:flex-row">
            {/* Mobile Header */}
            <header className="md:hidden bg-white border-b border-[var(--color-border)] p-4 flex items-center justify-between sticky top-0 z-40">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
                        <Leaf className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-[family-name:var(--font-playfair)] text-lg font-bold text-[var(--color-primary)]">
                        Produtor
                    </span>
                </div>
                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="p-2 -mr-2 text-[var(--color-text-main)]"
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
                    'fixed md:sticky top-0 h-screen w-64 bg-white border-r border-[var(--color-border)] flex flex-col z-50 transition-transform duration-300 ease-in-out md:translate-x-0',
                    isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                )}
            >
                <div className="px-6 py-5 border-b border-[var(--color-border)] flex justify-between items-center">
                    <div>
                        <div className="flex items-center gap-2.5 mb-1">
                            <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
                                <Leaf className="w-4 h-4 text-white" />
                            </div>
                            <h1 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-[var(--color-primary)]">
                                Produtor
                            </h1>
                        </div>
                        <p className="text-xs text-[var(--color-text-muted)] ml-[2.625rem]">Sítio Vale do Sol</p>
                    </div>
                    <button
                        onClick={() => setIsSidebarOpen(false)}
                        className="md:hidden p-1 text-[var(--color-text-muted)]"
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
                                        ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]'
                                        : 'text-[var(--color-text-muted)] hover:bg-gray-50 hover:text-[var(--color-text-main)]'
                                )}
                            >
                                <Icon size={18} />
                                <span>{label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-3 border-t border-[var(--color-border)] mt-auto">
                    <Link href="/" className="flex items-center gap-3 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors font-medium">
                        <LogOut size={18} />
                        <span>Voltar à Loja</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
                {children}
            </div>
        </div>
    );
}
