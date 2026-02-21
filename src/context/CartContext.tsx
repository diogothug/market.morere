'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem } from '@/lib/types';
import { useToast } from './ToastContext';

// Interface mínima para produtos adicionáveis ao carrinho
interface CartableProduct {
    id: string;
    name: string;
    unit: string;
    image?: string;
}

interface CartContextType {
    items: CartItem[];
    addItem: (product: CartableProduct, availabilityId: string, price: number) => void;
    removeItem: (availabilityId: string) => void;
    updateQuantity: (availabilityId: string, delta: number) => void;
    clearCart: () => void;
    itemCount: number;
    subtotal: number;
    isCartOpen: boolean;
    setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('morere-cart');
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart));
            } catch {
                console.error('Failed to parse cart');
            }
        }
    }, []);

    // Save to localStorage on change
    useEffect(() => {
        localStorage.setItem('morere-cart', JSON.stringify(items));
    }, [items]);

    const { addToast } = useToast();

    const addItem = (product: CartableProduct, availabilityId: string, price: number) => {
        setItems((prev) => {
            const existing = prev.find((i) => i.availabilityId === availabilityId);
            if (existing) {
                return prev.map((i: CartItem) =>
                    i.availabilityId === availabilityId
                        ? { ...i, quantity: i.quantity + 1 }
                        : i
                );
            }
            return [
                ...prev,
                {
                    availabilityId,
                    productName: product.name,
                    price, // Use curated price from availability
                    quantity: 1,
                    unit: product.unit,
                    image: product.image,
                },
            ];
        });
        setIsCartOpen(true);
        addToast(`${product.name} adicionado à cesta!`);
    };

    const removeItem = (availabilityId: string) => {
        setItems((prev) => prev.filter((i) => i.availabilityId !== availabilityId));
    };

    const updateQuantity = (availabilityId: string, delta: number) => {
        setItems((prev) => {
            return prev.map((i) => {
                if (i.availabilityId === availabilityId) {
                    const newQty = Math.max(0, i.quantity + delta);
                    return { ...i, quantity: newQty };
                }
                return i;
            }).filter(i => i.quantity > 0);
        });
    };

    const clearCart = () => setItems([]);

    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                addItem,
                removeItem,
                updateQuantity,
                clearCart,
                itemCount,
                subtotal,
                isCartOpen,
                setIsCartOpen,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
