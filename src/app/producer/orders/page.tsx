'use client';

import { MOCK_ORDERS } from '@/lib/mocks';
import { MOCK_CYCLES } from '@/lib/mocks';
import { Card } from '@/components/ui/Card';
import { Package, ClipboardList } from 'lucide-react';

export default function ProducerOrdersPage() {
    const PRODUCER_ID = 'p1';
    const activeCycle = MOCK_CYCLES.find(c => c.status === 'OPEN');

    const relevantItems = MOCK_ORDERS
        .filter(order => order.cycleId === activeCycle?.id)
        .flatMap(order => order.items)
        .filter(item => item.producerId === PRODUCER_ID);

    const aggregation: Record<string, { name: string; unit: string; totalQty: number }> = {};

    relevantItems.forEach(item => {
        if (!aggregation[item.productId]) {
            aggregation[item.productId] = {
                name: item.productName,
                unit: item.unit,
                totalQty: 0
            };
        }
        aggregation[item.productId].totalQty += item.quantity;
    });

    const aggregatedList = Object.values(aggregation);

    return (
        <main className="p-6 md:p-8 max-w-5xl">
            <header className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-primary)]">
                    Pedidos Agregados
                </h1>
                <p className="text-sm text-[var(--color-text-muted)] mt-1">
                    Itens a separar para o ciclo <span className="font-medium text-[var(--color-text-main)]">{activeCycle?.alias}</span>.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Aggregated List */}
                <Card variant="flat" className="lg:col-span-3 p-0 overflow-hidden">
                    <div className="bg-gray-50 px-5 py-3.5 border-b border-[var(--color-border)] flex items-center gap-2.5">
                        <ClipboardList size={18} className="text-[var(--color-primary)]" />
                        <h2 className="font-bold text-sm text-[var(--color-text-main)]">Lista de Consolidação (Colheita)</h2>
                    </div>
                    <div className="divide-y divide-[var(--color-border)]">
                        {aggregatedList.length === 0 ? (
                            <div className="p-10 text-center text-[var(--color-text-muted)]">
                                Nenhum pedido encontrado para este ciclo ainda.
                            </div>
                        ) : (
                            aggregatedList.map((item, idx) => (
                                <div key={idx} className="px-5 py-3.5 flex justify-between items-center hover:bg-gray-50/80 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 text-xs font-bold">
                                            {idx + 1}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-[var(--color-text-main)]">{item.name}</p>
                                            <p className="text-[11px] text-[var(--color-text-muted)]">{item.unit}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="block text-2xl font-bold text-[var(--color-primary)]">
                                            {item.totalQty}
                                        </span>
                                        <span className="text-[10px] text-[var(--color-text-muted)]">a separar</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </Card>

                {/* Summary */}
                <div className="lg:col-span-2 space-y-4">
                    <Card variant="flat" className="p-5 bg-[var(--color-primary)] text-white border-0">
                        <div className="flex items-center gap-2 mb-3">
                            <Package size={18} className="text-white/80" />
                            <h3 className="text-sm font-bold !text-white">Total de Itens</h3>
                        </div>
                        <p className="text-4xl font-bold !text-white">
                            {relevantItems.reduce((acc, item) => acc + item.quantity, 0)}
                        </p>
                        <p className="text-xs opacity-70 mt-1 text-white/70">
                            Soma de todas as unidades solicitadas.
                        </p>
                    </Card>

                    <Card variant="flat" className="p-5">
                        <h3 className="font-bold text-sm mb-3 text-[var(--color-text-main)]">Dicas para Separação</h3>
                        <ul className="space-y-2 text-xs text-[var(--color-text-muted)] leading-relaxed">
                            <li className="flex gap-2">
                                <span className="text-emerald-500 flex-shrink-0">●</span>
                                Colha as folhas na manhã da entrega para manter o frescor.
                            </li>
                            <li className="flex gap-2">
                                <span className="text-emerald-500 flex-shrink-0">●</span>
                                Identifique as caixas com o seu nome (Sítio Vale do Sol).
                            </li>
                            <li className="flex gap-2">
                                <span className="text-emerald-500 flex-shrink-0">●</span>
                                Em caso de quebra de estoque, avise a curadoria imediatamente.
                            </li>
                        </ul>
                    </Card>
                </div>
            </div>
        </main>
    );
}
