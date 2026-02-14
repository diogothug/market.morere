'use client';

import { useState } from 'react';
import { MOCK_CYCLES, MOCK_PRODUCTS, MOCK_AVAILABILITY } from '@/lib/mocks';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Save, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

export default function ProducerAvailabilityPage() {
    const PRODUCER_ID = 'p1';
    const activeCycle = MOCK_CYCLES.find(c => c.status === 'OPEN') || MOCK_CYCLES[0];
    const myProducts = MOCK_PRODUCTS.filter(p => p.producerId === PRODUCER_ID);

    const [availability, setAvailability] = useState(() => {
        return myProducts.map(product => {
            const existing = MOCK_AVAILABILITY.find(
                a => a.productId === product.id && a.cycleId === activeCycle.id
            );
            return {
                productId: product.id,
                qtyAvailable: existing ? existing.qtyAvailable : 0,
                price: existing ? existing.price : product.basePrice,
                isEnabled: !!existing
            };
        });
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (productId: string, field: 'qtyAvailable' | 'price', value: number) => {
        setAvailability(prev => prev.map(item =>
            item.productId === productId ? { ...item, [field]: value } : item
        ));
    };

    const toggleProduct = (productId: string) => {
        setAvailability(prev => prev.map(item =>
            item.productId === productId ? { ...item, isEnabled: !item.isEnabled } : item
        ));
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log('Disponibilidade Atualizada:', {
            cycleId: activeCycle.id,
            items: availability.filter(a => a.isEnabled)
        });
        setIsLoading(false);
        alert('Disponibilidade salva com sucesso!');
    };

    return (
        <main className="p-6 md:p-8 pb-24 max-w-5xl">
            <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-primary)]">
                    Disponibilidade no Ciclo
                </h1>
                <div className="flex items-center gap-2 mt-2 text-sm text-[var(--color-text-muted)]">
                    <span className="font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full text-xs">
                        {activeCycle.alias}
                    </span>
                    <span>•</span>
                    <span>Entrega: {activeCycle.deliveryDate.toLocaleDateString('pt-BR')}</span>
                </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8 flex items-start gap-3">
                <AlertCircle className="text-blue-500 flex-shrink-0 mt-0.5" size={20} />
                <div className="text-sm text-blue-800">
                    <p className="font-semibold mb-1">Como funciona?</p>
                    <p>Ative os produtos que você tem para este ciclo e informe a quantidade estimada. Você pode atualizar até o fechamento ({activeCycle.ordersClose.toLocaleDateString('pt-BR')}).</p>
                </div>
            </div>

            <div className="space-y-3">
                {myProducts.map(product => {
                    const state = availability.find(a => a.productId === product.id)!;

                    return (
                        <Card key={product.id} variant="flat" className={clsx(
                            "p-4 transition-all border-l-4",
                            state.isEnabled ? "border-l-emerald-500" : "border-l-gray-200 opacity-60"
                        )}>
                            <div className="flex flex-col md:flex-row items-center gap-5">
                                {/* Toggle & Info */}
                                <div className="flex items-center gap-4 flex-1 w-full">
                                    <input
                                        type="checkbox"
                                        checked={state.isEnabled}
                                        onChange={() => toggleProduct(product.id)}
                                        className="w-5 h-5 rounded border-gray-300 text-[var(--color-primary)] focus:ring-[var(--color-primary)] cursor-pointer"
                                    />
                                    <div className="w-11 h-11 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        {product.image && <img src={product.image} alt="" className="w-full h-full object-cover" />}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-[var(--color-text-main)]">{product.name}</h3>
                                        <p className="text-xs text-[var(--color-text-muted)]">{product.category}</p>
                                    </div>
                                </div>

                                {/* Inputs */}
                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <div className="flex-1 md:w-32">
                                        <label className="input-label text-xs">Preço (R$)</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            disabled={!state.isEnabled}
                                            value={state.price}
                                            onChange={(e) => handleChange(product.id, 'price', parseFloat(e.target.value))}
                                            className="input-field"
                                        />
                                    </div>
                                    <div className="flex-1 md:w-32">
                                        <label className="input-label text-xs">Qtd. {product.unit}</label>
                                        <input
                                            type="number"
                                            min="0"
                                            disabled={!state.isEnabled}
                                            value={state.qtyAvailable}
                                            onChange={(e) => handleChange(product.id, 'qtyAvailable', parseInt(e.target.value))}
                                            className="input-field"
                                        />
                                    </div>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Footer Action */}
            <div className="fixed bottom-0 left-0 md:left-64 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-[var(--color-border)] flex justify-end shadow-[0_-2px_8px_rgb(0_0_0/0.06)]">
                <Button
                    onClick={handleSubmit}
                    isLoading={isLoading}
                    leftIcon={<Save size={18} />}
                    className="w-full md:w-auto"
                >
                    Salvar Disponibilidade
                </Button>
            </div>
        </main>
    );
}
