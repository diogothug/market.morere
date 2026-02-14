'use client';

import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useCart } from '@/context/CartContext';
import { Plus, Check, MapPin, AlertCircle } from 'lucide-react';
import { Product, useAppStore } from '@/store/useAppStore';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addItem, items } = useCart();

    // Buscar produtor da store
    const producer = useAppStore(state => state.producers.find(p => p.id === product.producerId));

    // Ajuste temporario enquanto CartContext nao suporta product.id direto como availabilityId
    const cartItem = items.find(i => i.originalProductId === product.id || i.availabilityId === product.id);
    const quantityInCart = cartItem?.quantity || 0;

    const handleAdd = () => {
        if (product.stock > 0) {
            addItem(product, product.id, product.price);
        }
    };

    const isLowStock = product.stock > 0 && product.stock <= 5;
    const isOutOfStock = product.stock === 0;

    return (
        <Card
            variant="flat"
            className="group flex flex-col h-full hover:shadow-xl hover:border-[var(--color-primary)]/30 transition-all duration-300 overflow-hidden relative"
        >
            {/* Imagem */}
            <div className="relative overflow-hidden bg-gray-100" style={{ paddingBottom: '75%' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={product.image || '/placeholder.jpg'}
                    alt={product.name}
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out ${isOutOfStock ? 'grayscale opacity-50' : 'group-hover:scale-105'}`}
                />

                {/* Categoria Badge */}
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-md text-[var(--color-text-muted)] shadow-sm z-10">
                    {product.category}
                </span>

                {/* Avatar do Produtor (Emotional UX) */}
                {producer && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-white/90 backdrop-blur-md pl-1 pr-3 py-1 rounded-full shadow-sm z-10">
                        <span className="text-lg">{producer.image}</span>
                        <div className="flex flex-col text-left">
                            <span className="text-[9px] uppercase font-bold text-[var(--color-text-muted)] leading-none">Feito por</span>
                            <span className="text-xs font-bold text-[var(--color-text-main)] leading-none mt-0.5">{producer.name.split(' ')[0]}</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Conteúdo */}
            <div className="flex-1 flex flex-col p-4 pt-4">
                <div className="mb-2">
                    <h3 className="font-bold text-lg text-[var(--color-text-main)] leading-tight group-hover:text-[var(--color-primary)] transition-colors">
                        {product.name}
                    </h3>
                    {producer && (
                        <p className="text-xs text-[var(--color-text-muted)] flex items-center gap-1 mt-1 font-medium">
                            <MapPin size={12} className="text-[var(--color-primary)]" /> {producer.location}
                        </p>
                    )}
                </div>

                <p className="text-[13px] text-[var(--color-text-muted)] mb-4 flex-1 line-clamp-2 leading-relaxed opacity-80">
                    {product.description}
                </p>

                {/* Estoque e Preço */}
                <div className="flex justify-between items-end mt-auto border-t border-dashed border-gray-100 pt-3">
                    <div>
                        <span className="text-[10px] text-[var(--color-text-muted)] uppercase font-semibold tracking-wider">
                            por {product.unit.toLowerCase()}
                        </span>
                        <p className="font-mono font-bold text-[var(--color-primary)] text-xl leading-none mt-0.5 bg-green-50 px-2 py-0.5 rounded -ml-2 inline-block">
                            R$ {product.price.toFixed(2)}
                        </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        {isLowStock && (
                            <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse border border-orange-100">
                                <AlertCircle size={10} /> Restam {product.stock}
                            </span>
                        )}
                        {isOutOfStock ? (
                            <span className="text-xs font-bold text-gray-400 bg-gray-100 px-3 py-1.5 rounded-lg">
                                Esgotado
                            </span>
                        ) : (
                            <Button
                                size="sm"
                                onClick={handleAdd}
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
                        )}
                    </div>
                </div>
            </div>
        </Card>
    );
}
