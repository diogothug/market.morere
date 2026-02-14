'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore'; // Hook da Store Global
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, Leaf, Search, MapPin } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function Home() {
    // Consumir dados da Store Global
    const { products, cycles } = useAppStore();
    const activeCycle = cycles.find(c => c.status === 'OPEN');

    // Estado local de UI
    const { setIsCartOpen, itemCount } = useCart();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [hydrated, setHydrated] = useState(false);

    // Evitar hydration mismatch do Zustand persist
    useEffect(() => {
        setHydrated(true);
    }, []);

    // Se estiver hidratado, filtra os produtos. Se não, array vazio.
    const filteredProducts = hydrated ? products.filter(p => {
        const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
        const matchesSearch = searchTerm
            ? p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
            : true;

        // Só mostrar produtos com estoque > 0 ou permitir mostrar esgotados com opacidade?
        // Vamos mostrar todos para o usuário ver o catálogo completo.
        return matchesCategory && matchesSearch;
    }) : [];

    // Agrupar por categoria
    const categories = hydrated ? [...new Set(products.map(p => p.category))] : [];

    if (!hydrated) return null; // ou um loader bonito

    return (
        <main className="min-h-screen bg-[#f8f9fa]">
            {/* ── Navbar ── */}
            <nav className="sticky top-0 z-30 bg-white/90 backdrop-blur-lg border-b border-gray-100 shadow-sm">
                <div className="container-custom flex justify-between items-center py-4">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] flex items-center justify-center shadow-lg shadow-green-900/10">
                            <Leaf className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[var(--color-primary)] tracking-tight">
                            Morere.prod
                        </span>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="relative p-2 rounded-full hover:bg-gray-100"
                        onClick={() => setIsCartOpen(true)}
                        aria-label="Abrir carrinho"
                    >
                        <ShoppingBag className="w-6 h-6 text-gray-700" />
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md border-2 border-white animate-bounce-subtle">
                                {itemCount}
                            </span>
                        )}
                    </Button>
                </div>
            </nav>

            {/* ── Hero Narrativo (Emotional UX) ── */}
            <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
                {/* Imagem de Fundo (Placeholder de Sítio) */}
                <div className="absolute inset-0 bg-[url('/images/farm-hero.jpg')] bg-cover bg-center md:bg-fixed" style={{ backgroundColor: '#2c5e2e' }}>
                    {/* Fallback gradient se a imagem não carregar */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1a4d2e] to-[#0f2818] opacity-90 mix-blend-multiply" />
                </div>

                <div className="container-custom relative z-10 text-center text-white py-20">
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-widest mb-6 text-white/90">
                        <MapPin size={12} className="inline mr-1 -mt-0.5" /> Safra da Semana
                    </span>

                    <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl mb-6 drop-shadow-2xl font-bold leading-tight">
                        Do quintal da Dona Marly <br className="hidden md:block" /> para sua mesa.
                    </h1>

                    <p className="text-lg md:text-xl font-light text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Nesta semana, celebramos a colheita de hortaliças orgânicas em Bainema.
                        Apoie quem planta com amor e respeito à terra.
                    </p>

                    {activeCycle ? (
                        <div className="inline-flex items-center gap-3 bg-white text-[var(--color-primary)] px-6 py-3 rounded-full font-bold shadow-xl transform hover:scale-105 transition-transform cursor-default">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            {activeCycle.alias} — Entregas {new Date(activeCycle.deliveryDate).toLocaleDateString('pt-BR')}
                        </div>
                    ) : (
                        <div className="bg-red-500/80 backdrop-blur px-6 py-3 rounded-full text-white font-bold">
                            Vendas Fechadas no Momento
                        </div>
                    )}
                </div>
            </section>

            {/* ── Busca e Filtros ── */}
            <div className="container-custom py-8 -mt-10 relative z-20 space-y-6">
                {/* Barra de Busca Flutuante */}
                <div className="max-w-2xl mx-auto relative group">
                    <input
                        type="text"
                        placeholder="O que você procura hoje? (Mel, Ovos, Alface...)"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border-none shadow-xl text-base focus:ring-4 focus:ring-[var(--color-primary)]/20 outline-none transition-all placeholder:text-gray-400 bg-white group-hover:scale-[1.01]"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)] w-5 h-5 opacity-70" />
                </div>

                {/* Categorias Pills */}
                {categories.length > 0 && (
                    <div className="flex gap-2 flex-wrap justify-center overflow-x-auto pb-2 scrollbar-hide">
                        <button
                            onClick={() => setSelectedCategory(null)}
                            className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 border whitespace-nowrap ${selectedCategory === null
                                    ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-md transform scale-105'
                                    : 'bg-white text-gray-600 border-gray-200 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                                }`}
                        >
                            Todos
                        </button>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 border whitespace-nowrap ${selectedCategory === cat
                                        ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-md transform scale-105'
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* ── Grid de Produtos ── */}
            <section className="container-custom pb-20 pt-4">
                <div className="flex items-center gap-3 mb-8">
                    <div className="h-8 w-1 bg-[var(--color-secondary)] rounded-full" />
                    <h2 className="text-2xl font-bold text-gray-800">
                        Produtos Fresquinhos
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-24 bg-white rounded-3xl border border-gray-100 shadow-sm">
                        <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-200" />
                        <h3 className="text-xl font-bold text-gray-400">Nenhum produto encontrado</h3>
                        <p className="text-gray-400 mt-2">Tente buscar por outro termo ou categoria.</p>
                    </div>
                )}
            </section>

            {/* ── Footer Simples ── */}
            <footer className="bg-white border-t border-gray-100 py-12">
                <div className="container-custom text-center">
                    <Leaf className="w-8 h-8 text-[var(--color-primary)] mx-auto mb-4 opacity-30" />
                    <p className="font-[family-name:var(--font-playfair)] text-xl text-[var(--color-primary)] font-bold mb-2">Morere.prod</p>
                    <p className="text-gray-500 mb-6 max-w-md mx-auto">Conectando a comunidade através da comida de verdade. Apoie o pequeno produtor.</p>
                    <p className="text-xs text-gray-300">© 2024 Morere.prod • Feito com amor na Bahia</p>
                </div>
            </footer>
        </main>
    );
}
