'use client';

import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export function CartSidebar() {
    const { isCartOpen, setIsCartOpen, items, updateQuantity, removeItem, subtotal } = useCart();

    if (!isCartOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-fade-in"
                onClick={() => setIsCartOpen(false)}
            />

            {/* Sidebar Panel */}
            <div className="fixed inset-y-0 right-0 w-full max-w-md bg-[var(--color-bg)] shadow-2xl z-50 flex flex-col border-l border-[var(--color-border)] animate-slide-in-right">

                {/* Header */}
                <div className="px-6 py-5 border-b border-[var(--color-border)] flex justify-between items-center bg-white">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center">
                            <ShoppingBag className="w-5 h-5 text-[var(--color-primary)]" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold font-[family-name:var(--font-playfair)] text-[var(--color-text-main)]">Sua Cesta</h2>
                            <p className="text-xs text-[var(--color-text-muted)]">{items.length} {items.length === 1 ? 'item' : 'itens'}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsCartOpen(false)}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-[var(--color-text-muted)] py-12">
                            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-5">
                                <ShoppingBag size={32} className="text-gray-300" />
                            </div>
                            <p className="font-medium text-[var(--color-text-main)] mb-1">Cesta vazia</p>
                            <p className="text-sm mb-6">Adicione produtos para começar.</p>
                            <Button variant="outline" size="sm" onClick={() => setIsCartOpen(false)}>
                                Voltar às compras
                            </Button>
                        </div>
                    ) : (
                        items.map(item => (
                            <div key={item.availabilityId} className="flex gap-3 p-3 bg-white rounded-xl border border-[var(--color-border)] shadow-sm hover:shadow transition-shadow">
                                <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden relative flex-shrink-0">
                                    {item.image && (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={item.image} alt={item.productName} className="w-full h-full object-cover" />
                                    )}
                                </div>
                                <div className="flex-1 flex flex-col justify-between min-w-0">
                                    <div className="flex justify-between items-start gap-2">
                                        <h4 className="font-semibold text-sm text-[var(--color-text-main)] truncate">{item.productName}</h4>
                                        <button
                                            onClick={() => removeItem(item.availabilityId)}
                                            className="text-gray-300 hover:text-red-500 transition-colors flex-shrink-0 cursor-pointer"
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                    <p className="text-xs text-[var(--color-text-muted)]">R$ {item.price.toFixed(2)} / {item.unit.toLowerCase()}</p>

                                    <div className="flex justify-between items-center mt-1.5">
                                        <div className="flex items-center gap-0 bg-gray-50 rounded-lg border border-[var(--color-border)]">
                                            <button
                                                onClick={() => updateQuantity(item.availabilityId, -1)}
                                                className="p-1.5 hover:bg-gray-200 rounded-l-lg transition-colors cursor-pointer"
                                            >
                                                <Minus size={12} />
                                            </button>
                                            <span className="text-sm font-mono w-7 text-center font-semibold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.availabilityId, 1)}
                                                className="p-1.5 hover:bg-gray-200 rounded-r-lg transition-colors cursor-pointer"
                                            >
                                                <Plus size={12} />
                                            </button>
                                        </div>
                                        <span className="font-bold text-sm text-[var(--color-primary)]">R$ {(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="px-6 py-5 border-t border-[var(--color-border)] bg-white">
                        <div className="flex justify-between mb-1 text-sm">
                            <span className="text-[var(--color-text-muted)]">Subtotal</span>
                            <span className="font-medium">R$ {subtotal.toFixed(2)}</span>
                        </div>
                        <p className="text-[10px] text-[var(--color-text-muted)] mb-4">Taxas de entrega calculadas no checkout.</p>
                        <div className="flex justify-between mb-5 text-xl font-bold text-[var(--color-primary)]">
                            <span>Total</span>
                            <span>R$ {subtotal.toFixed(2)}</span>
                        </div>
                        <Link href="/checkout" onClick={() => setIsCartOpen(false)}>
                            <Button className="w-full py-3.5 text-base" size="lg">
                                Ir para Checkout
                            </Button>
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
