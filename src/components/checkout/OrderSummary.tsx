'use client';

import { useCart } from '@/context/CartContext';
import { Card } from '@/components/ui/Card';

export function OrderSummary() {
    const { items, subtotal } = useCart();

    return (
        <Card variant="flat" className="p-6 h-fit sticky top-24">
            <h2 className="text-lg font-bold font-[family-name:var(--font-playfair)] mb-5 text-[var(--color-primary)]">
                Resumo do Pedido
            </h2>

            <div className="space-y-3 mb-5">
                {items.map((item) => (
                    <div key={item.availabilityId} className="flex justify-between items-center text-sm gap-4">
                        <div className="flex items-center gap-2 min-w-0">
                            <span className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-bold w-6 h-6 rounded flex items-center justify-center flex-shrink-0">
                                {item.quantity}
                            </span>
                            <span className="text-[var(--color-text-main)] truncate">
                                {item.productName}
                            </span>
                        </div>
                        <span className="font-semibold text-[var(--color-text-main)] flex-shrink-0">
                            R$ {(item.price * item.quantity).toFixed(2)}
                        </span>
                    </div>
                ))}
            </div>

            <div className="border-t border-[var(--color-border)] pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-[var(--color-text-muted)]">Subtotal</span>
                    <span className="text-[var(--color-text-main)]">R$ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-[var(--color-text-muted)]">Entrega</span>
                    <span className="text-[var(--color-text-muted)] italic text-xs">A combinar</span>
                </div>
                <div className="border-t border-[var(--color-border)] pt-3 flex justify-between font-bold text-lg text-[var(--color-primary)]">
                    <span>Total</span>
                    <span>R$ {subtotal.toFixed(2)}</span>
                </div>
                <p className="text-[10px] text-[var(--color-text-muted)] text-center pt-1">
                    Pagamento e entrega combinados via WhatsApp
                </p>
            </div>
        </Card>
    );
}
