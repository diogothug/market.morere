'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { Send, MessageCircle } from 'lucide-react';

interface FormData {
    name: string;
    phone: string;
    address: string;
    neighborhood: string;
    notes: string;
    paymentMethod: 'PIX' | 'CASH' | 'CARD';
    isSubscription: boolean;
}

export function CheckoutForm() {
    const router = useRouter();
    const { items, subtotal, clearCart } = useCart();
    const { addOrder } = useAppStore();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        name: '',
        phone: '',
        address: '',
        neighborhood: '',
        notes: '',
        paymentMethod: 'PIX',
        isSubscription: false,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simular processamento
        await new Promise(resolve => setTimeout(resolve, 1200));

        // Registrar pedido na store
        addOrder({
            userId: 'u1',
            total: subtotal,
            items: items.map(item => ({
                offerId: item.availabilityId,
                productName: item.productName,
                quantity: item.quantity,
                price: item.price,
                priceAtPurchase: item.price,
                producerId: 'p1', // Simplificação para demo
            })),
            isSubscription: formData.isSubscription,
        });

        clearCart();
        router.push(`/checkout/success?subscription=${formData.isSubscription}`);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6" id="checkout-form">
            {/* Nome */}
            <div>
                <label htmlFor="checkout-name" className="input-label">
                    Nome Completo
                </label>
                <input
                    type="text"
                    id="checkout-name"
                    name="name"
                    required
                    className="input-field"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Como devemos te chamar?"
                />
            </div>

            {/* Telefone */}
            <div>
                <label htmlFor="checkout-phone" className="input-label">
                    WhatsApp / Telefone
                </label>
                <input
                    type="tel"
                    id="checkout-phone"
                    name="phone"
                    required
                    className="input-field"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(75) 99999-9999"
                />
                <p className="text-[10px] text-[var(--color-text-muted)] mt-1 flex items-center gap-1">
                    <MessageCircle size={10} /> Enviaremos a confirmação por WhatsApp.
                </p>
            </div>

            {/* Endereço */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                    <label htmlFor="checkout-address" className="input-label">
                        Endereço de Entrega
                    </label>
                    <input
                        type="text"
                        id="checkout-address"
                        name="address"
                        required
                        className="input-field"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Rua, número, complemento..."
                    />
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="checkout-neighborhood" className="input-label">
                        Bairro / Referência
                    </label>
                    <input
                        type="text"
                        id="checkout-neighborhood"
                        name="neighborhood"
                        className="input-field"
                        value={formData.neighborhood}
                        onChange={handleChange}
                        placeholder="Próximo ao..."
                    />
                </div>
            </div>

            {/* Pagamento */}
            <div>
                <label htmlFor="checkout-payment" className="input-label">
                    Forma de Pagamento
                </label>
                <div className="grid grid-cols-3 gap-2 mt-1">
                    {(['PIX', 'CASH', 'CARD'] as const).map((method) => (
                        <button
                            type="button"
                            key={method}
                            onClick={() => setFormData(prev => ({ ...prev, paymentMethod: method }))}
                            className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-all border cursor-pointer ${formData.paymentMethod === method
                                ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-sm'
                                : 'bg-white text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
                                }`}
                        >
                            {method === 'PIX' && '💸 PIX'}
                            {method === 'CASH' && '💵 Dinheiro'}
                            {method === 'CARD' && '💳 Cartão'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Observações */}
            <div>
                <label htmlFor="checkout-notes" className="input-label">
                    Observações (opcional)
                </label>
                <textarea
                    id="checkout-notes"
                    name="notes"
                    rows={3}
                    className="input-field resize-none"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Horário preferencial, alergias, troco para..."
                />
            </div>

            {/* Assinatura */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                    <input
                        type="checkbox"
                        name="isSubscription"
                        checked={formData.isSubscription}
                        onChange={handleChange}
                        className="w-5 h-5 rounded border-amber-300 text-[var(--color-secondary)] focus:ring-[var(--color-secondary)] mt-0.5 cursor-pointer"
                    />
                    <div>
                        <span className="font-bold text-sm text-amber-900 block">
                            🌱 Quero receber toda semana!
                        </span>
                        <span className="text-xs text-amber-700 leading-relaxed block mt-0.5">
                            Assine e garanta seus produtos favoritos sem precisar pedir novamente.
                            Você apoia diretamente os produtores locais.
                        </span>
                    </div>
                </label>
            </div>

            {/* Submit */}
            <Button
                type="submit"
                isLoading={isLoading}
                leftIcon={<Send size={18} />}
                size="lg"
                className="w-full !py-4 text-base shadow-lg hover:shadow-xl transition-shadow"
            >
                Confirmar Pedido — R$ {subtotal.toFixed(2)}
            </Button>

            <p className="text-xs text-center text-[var(--color-text-muted)] leading-relaxed">
                Ao confirmar, um produtor local começa a preparar seu pedido com carinho. ❤️
            </p>
        </form>
    );
}
