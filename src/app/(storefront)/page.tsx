'use client';

import { MOCK_CYCLES, MOCK_AVAILABILITY } from '@/lib/mocks';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ShoppingBag, Leaf, Search, Plus, Check, Truck, Clock, ArrowRight, Heart, MapPin, Star } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
    const { setIsCartOpen, itemCount, addItem, items } = useCart();
    const [searchTerm, setSearchTerm] = useState('');

    const activeCycle = MOCK_CYCLES.find(c => c.status === 'OPEN');
    const availableItems = MOCK_AVAILABILITY.filter(a => a.cycleId === activeCycle?.id && a.product);

    // Categorias únicas extraídas dos produtos disponíveis
    const categories = Array.from(new Set(availableItems.map(a => a.product?.category).filter(Boolean)));
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

    // Filtrar por busca e categoria
    const filteredItems = availableItems.filter(a => {
        const product = a.product;
        if (!product) return false;
        const matchesSearch = searchTerm === '' ||
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = !activeCategory || product.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    const handleAddToCart = (item: typeof availableItems[0]) => {
        if (!item.product) return;
        const price = item.curatedPrice || item.price;
        addItem(item.product, item.id, price);
    };

    return (
        <div className="min-h-screen bg-[var(--color-bg)]">
            {/* ── Navbar ── */}
            <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-[var(--color-border)] shadow-sm">
                <div className="container-custom flex justify-between items-center h-16">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center shadow-sm">
                            <Leaf className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[var(--color-primary)]">
                            Morere.prod
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link href="/producer" className="hidden sm:block text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">
                            Sou Produtor
                        </Link>
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative p-2.5 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
                            aria-label="Abrir carrinho"
                        >
                            <ShoppingBag size={22} className="text-[var(--color-primary)]" />
                            {itemCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 bg-[var(--color-secondary)] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm animate-scale-up">
                                    {itemCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </nav>

            {/* ── Hero Section ── */}
            <section className="bg-gradient-to-br from-[var(--color-primary)] via-[#2d5558] to-[#1a3a3d] text-white py-14 md:py-20 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0 opacity-[0.04]">
                    <div className="absolute top-10 right-10 w-64 h-64 rounded-full border-2 border-white" />
                    <div className="absolute bottom-0 left-20 w-40 h-40 rounded-full border border-white" />
                </div>

                <div className="container-custom relative z-10">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="bg-white/15 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                Ciclo da Semana
                            </span>
                            {activeCycle && (
                                <span className="bg-emerald-400/20 text-emerald-300 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-emerald-400/30">
                                    Vendas Abertas
                                </span>
                            )}
                        </div>

                        <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
                            {activeCycle?.alias || 'Da Terra à Mesa'}
                        </h1>

                        <p className="text-white/70 text-lg md:text-xl mb-6 leading-relaxed max-w-xl">
                            Produtos frescos de produtores locais de Moreré,
                            direto do campo para sua casa.
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-sm">
                            {activeCycle && (
                                <>
                                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-lg">
                                        <Truck size={16} className="text-emerald-300" />
                                        <span>Entregas: {activeCycle.deliveryDate.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                                    </div>
                                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-lg">
                                        <Clock size={16} className="text-amber-300" />
                                        <span>Pedidos até: {activeCycle.ordersClose.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Main Content ── */}
            <main className="container-custom py-10">

                {/* Search Bar */}
                <div className="mb-8">
                    <div className="relative max-w-lg">
                        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
                        <input
                            type="text"
                            placeholder="Buscar produtos frescos..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input-field !pl-11 !rounded-xl !bg-white shadow-sm"
                            id="search-products"
                        />
                    </div>
                </div>

                {/* Category Filters */}
                <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
                    <button
                        onClick={() => setActiveCategory(null)}
                        className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${!activeCategory
                                ? 'bg-[var(--color-primary)] text-white shadow-sm'
                                : 'bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                            }`}
                    >
                        Todos
                    </button>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat === activeCategory ? null : cat!)}
                            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${activeCategory === cat
                                    ? 'bg-[var(--color-primary)] text-white shadow-sm'
                                    : 'bg-white text-[var(--color-text-muted)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Products Header */}
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-primary)]">
                            Da Terra
                        </h2>
                        <p className="text-sm text-[var(--color-text-muted)] mt-1">
                            {filteredItems.length} itens disponíveis
                        </p>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-16">
                    {filteredItems.map((item) => {
                        const product = item.product!;
                        const price = item.curatedPrice || item.price;
                        const cartItem = items.find(ci => ci.availabilityId === item.id);
                        const quantityInCart = cartItem?.quantity || 0;
                        const remainingStock = item.qtyAvailable - item.qtyReserved;
                        const isLowStock = remainingStock > 0 && remainingStock <= 5;

                        return (
                            <Card
                                key={item.id}
                                variant="flat"
                                className="group flex flex-col h-full hover:shadow-xl hover:border-[var(--color-primary)]/30 transition-all duration-300 overflow-hidden"
                            >
                                {/* Imagem */}
                                <div className="relative overflow-hidden bg-gray-100" style={{ paddingBottom: '75%' }}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={product.image || '/placeholder.jpg'}
                                        alt={product.name}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    />
                                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-md text-[var(--color-text-muted)] shadow-sm z-10">
                                        {product.category}
                                    </span>
                                </div>

                                {/* Conteúdo */}
                                <div className="flex-1 flex flex-col p-4">
                                    <div className="mb-2">
                                        <h3 className="font-bold text-lg text-[var(--color-text-main)] leading-tight group-hover:text-[var(--color-primary)] transition-colors">
                                            {product.name}
                                        </h3>
                                        {product.description && (
                                            <p className="text-[13px] text-[var(--color-text-muted)] mt-1 line-clamp-2 leading-relaxed opacity-80">
                                                {product.description}
                                            </p>
                                        )}
                                    </div>

                                    {/* Preço e Ação */}
                                    <div className="flex justify-between items-end mt-auto border-t border-dashed border-gray-100 pt-3">
                                        <div>
                                            <span className="text-[10px] text-[var(--color-text-muted)] uppercase font-semibold tracking-wider">
                                                por {product.unit.toLowerCase()}
                                            </span>
                                            <p className="font-mono font-bold text-[var(--color-primary)] text-xl leading-none mt-0.5 bg-green-50 px-2 py-0.5 rounded -ml-2 inline-block">
                                                R$ {price.toFixed(2)}
                                            </p>
                                            {item.curatedPrice && item.curatedPrice !== item.price && (
                                                <span className="text-[10px] text-[var(--color-text-muted)] line-through ml-1">
                                                    R$ {item.price.toFixed(2)}
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex flex-col items-end gap-2">
                                            {isLowStock && (
                                                <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse border border-orange-100">
                                                    Restam {remainingStock}
                                                </span>
                                            )}
                                            <Button
                                                size="sm"
                                                onClick={() => handleAddToCart(item)}
                                                className={`rounded-xl !h-10 px-4 flex items-center justify-center shadow-sm transition-all ${quantityInCart > 0
                                                        ? 'bg-[var(--color-success)] hover:bg-[var(--color-success)]/90 ring-2 ring-[var(--color-success)]/20'
                                                        : 'bg-[var(--color-secondary)] hover:bg-[var(--color-primary)] hover:scale-105'
                                                    } text-white`}
                                                title="Adicionar à Cesta"
                                            >
                                                {quantityInCart > 0 ? (
                                                    <span className="flex items-center gap-1 font-bold"><Check size={16} strokeWidth={3} /> {quantityInCart}</span>
                                                ) : (
                                                    <Plus size={20} />
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                </div>

                {filteredItems.length === 0 && (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search size={32} className="text-gray-300" />
                        </div>
                        <h3 className="text-lg font-bold text-[var(--color-text-main)] mb-2">Nenhum produto encontrado</h3>
                        <p className="text-[var(--color-text-muted)]">Tente buscar por outro termo ou categoria.</p>
                    </div>
                )}

                {/* Impacto / Sobre */}
                <section className="mt-8 mb-12">
                    <Card variant="flat" className="p-8 md:p-12 bg-gradient-to-br from-[var(--color-primary)] to-[#1a3a3d] text-white border-0 overflow-hidden relative">
                        <div className="absolute right-0 top-0 opacity-5">
                            <Heart size={200} />
                        </div>
                        <div className="relative z-10 max-w-xl">
                            <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold !text-white mb-4">
                                Cada compra fortalece a comunidade local
                            </h3>
                            <p className="text-white/75 leading-relaxed mb-6">
                                Na Morere.prod, 100% do valor vai direto para os produtores.
                                Sem intermediários, sem desperdício. Você compra fresco e apoia quem cultiva com amor.
                            </p>
                            <div className="flex flex-wrap gap-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/15 backdrop-blur rounded-lg flex items-center justify-center">
                                        <MapPin size={20} className="text-emerald-300" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-white text-sm">Moreré, BA</p>
                                        <p className="text-[10px] text-white/60 uppercase tracking-wider">Produção Local</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/15 backdrop-blur rounded-lg flex items-center justify-center">
                                        <Star size={20} className="text-amber-300" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-white text-sm">100%</p>
                                        <p className="text-[10px] text-white/60 uppercase tracking-wider">P/ Produtores</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </section>
            </main>

            {/* ── Footer ── */}
            <footer className="bg-white border-t border-[var(--color-border)] py-8">
                <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Leaf size={18} className="text-[var(--color-primary)]" />
                        <span className="font-[family-name:var(--font-playfair)] font-bold text-[var(--color-primary)]">
                            Morere.prod
                        </span>
                    </div>
                    <p className="text-sm text-[var(--color-text-muted)]">
                        Conectando produtores locais diretamente a você.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin"
                            className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
                        >
                            Admin
                        </Link>
                        <Link
                            href="/producer"
                            className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
                        >
                            Produtor
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
