'use client';

import { useCart } from '@/context/CartContext';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag } from 'lucide-react';

export default function CheckoutPage() {
    const { itemCount } = useCart();

    if (itemCount === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[var(--color-bg)]">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                    <ShoppingBag size={32} className="text-gray-300" />
                </div>
                <h1 className="text-2xl font-bold font-[family-name:var(--font-playfair)] mb-2 text-[var(--color-primary)]">
                    Sua cesta está vazia
                </h1>
                <p className="text-[var(--color-text-muted)] mb-8">
                    Adicione produtos antes de finalizar o pedido.
                </p>
                <Link href="/">
                    <Button variant="outline">
                        <ArrowLeft className="h-4 w-4" />
                        Voltar para a Loja
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[var(--color-bg)] py-12">
            <div className="container-custom">
                <div className="mb-8">
                    <Link href="/" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)] inline-flex items-center gap-1.5 mb-4 transition-colors">
                        <ArrowLeft className="h-4 w-4" />
                        Continuar Comprando
                    </Link>
                    <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-primary)]">
                        Finalizar Pedido
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                    <div className="lg:col-span-2">
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-[var(--color-border)]">
                            <h2 className="text-lg font-bold mb-6 flex items-center gap-3 text-[var(--color-text-main)]">
                                <span className="bg-[var(--color-primary)] text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                                Dados de Entrega
                            </h2>
                            <CheckoutForm />
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <OrderSummary />
                    </div>
                </div>
            </div>
        </main>
    );
}
