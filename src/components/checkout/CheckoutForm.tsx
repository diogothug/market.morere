'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { useToast } from '@/context/ToastContext';
import { useAppStore } from '@/store/useAppStore';
import { Heart, Repeat } from 'lucide-react';

interface FormData {
    name: string;
    whatsapp: string;
    address: string;
    notes: string;
}

export function CheckoutForm() {
    const { items, subtotal, clearCart } = useCart();
    const { addOrder } = useAppStore();
    const router = useRouter();
    const { addToast } = useToast();

    const [isLoading, setIsLoading] = useState(false);
    const [isSubscription, setIsSubscription] = useState(false);

    const [formData, setFormData] = useState<FormData>({
        name: '',
        whatsapp: '',
        address: '',
        notes: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simular processamento
        await new Promise(resolve => setTimeout(resolve, 1500));

        // 1. Criar Pedido na Store (Lógica Real)
        addOrder({
            customerName: formData.name,
            total: subtotal,
            items: items.map(i => ({
                productId: i.originalProductId, // Ajuste se necessário conforme CartItem
                quantity: i.quantity,
                priceAtPurchase: i.price,
                productName: i.productName,
                producerId: i.product.producerId, // Precisa vir do item do carrinho
            })),
            isSubscription
        });

        // 2. Feedback e Limpeza
        addToast('Pedido realizado com sucesso! 🌱');
        clearCart();

        // 3. Redirecionar para Sucesso de Impacto
        router.push(`/checkout/success?subscription=${isSubscription}`);
        setIsLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                <div>
                    <label htmlFor="name" className="input-label">Nome Completo</label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        className="input-field"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Como gostaria de ser chamado?"
                    />
                </div>

                <div>
                    <label htmlFor="whatsapp" className="input-label">WhatsApp</label>
                    <input
                        type="tel"
                        name="whatsapp"
                        id="whatsapp"
                        required
                        placeholder="(75) 99999-9999"
                        className="input-field"
                        value={formData.whatsapp}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label htmlFor="address" className="input-label">Endereço de Entrega</label>
                    <textarea
                        name="address"
                        id="address"
                        required
                        rows={3}
                        className="input-field resize-none"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Rua, número, complemento..."
                    />
                </div>

                <div>
                    <label htmlFor="notes" className="input-label">
                        Observações <span className="text-[var(--color-text-muted)] font-normal">(Opcional)</span>
                    </label>
                    <input
                        type="text"
                        name="notes"
                        id="notes"
                        className="input-field"
                        placeholder="Ex: Deixar na portaria..."
                        value={formData.notes}
                        onChange={handleChange}
                    />
                </div>
            </div>

            {/* Assinatura de Impacto (Emotional UX) */}
            <div
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-4 ${isSubscription
                        ? 'border-[var(--color-primary)] bg-green-50'
                        : 'border-gray-200 hover:border-[var(--color-primary)]/50'
                    }`}
                onClick={() => setIsSubscription(!isSubscription)}
            >
                <div className={`w-6 h-6 rounded border flex items-center justify-center mt-0.5 transition-colors ${isSubscription ? 'bg-[var(--color-primary)] border-[var(--color-primary)] text-white' : 'border-gray-300 bg-white'
                    }`}>
                    {isSubscription && <Repeat size={14} strokeWidth={3} />}
                </div>
                <div>
                    <h4 className="font-bold text-[var(--color-text-main)] flex items-center gap-2">
                        Quero apoiar semanalmente
                        {isSubscription && <Heart size={16} className="text-red-500 fill-red-500 animate-pulse" />}
                    </h4>
                    <p className="text-sm text-[var(--color-text-muted)] mt-1">
                        Transforme este pedido em uma assinatura semanal. Você ajuda o produtor a planejar a colheita e garante produtos frescos sempre.
                    </p>
                </div>
            </div>

            <div className="pt-2">
                <Button type="submit" size="lg" className="w-full shadow-lg hover:shadow-xl transition-all" isLoading={isLoading} disabled={items.length === 0}>
                    Confirmar Pedido
                </Button>
                <p className="text-center text-xs text-[var(--color-text-muted)] mt-4 flex items-center justify-center gap-1">
                    <Heart size={12} className="text-red-400" />
                    Sua compra fortalece a economia local de Morere.
                </p>
            </div>
        </form>
    );
}
