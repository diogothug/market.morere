'use client';

import { useEffect, useState } from 'react';
import { useAppStore, OrderItem } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { DollarSign, TrendingUp, Package, Star, Download } from 'lucide-react';

export default function ProducerFinancialPage() {
    const { orders } = useAppStore();
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        setHydrated(true);
    }, []);

    if (!hydrated) return null;

    // Hardcoded Producer ID para Demo (Dona Marly)
    const CURRENT_PRODUCER_ID = 'p1';

    // Filipar itens deste produtor
    const myItems: OrderItem[] = orders.flatMap(o => o.items).filter(i => i.producerId === CURRENT_PRODUCER_ID);

    // Calcular Totais
    const totalSales = myItems.reduce((acc, item) => acc + (item.quantity * item.priceAtPurchase), 0);
    const itemsCount = myItems.reduce((acc, item) => acc + item.quantity, 0);

    // Agrupar por produto
    const salesByProduct = myItems.reduce((acc, item) => {
        const existing = acc.find(p => p.name === item.productName);
        if (existing) {
            existing.qty += item.quantity;
            existing.total += item.quantity * item.priceAtPurchase;
        } else {
            acc.push({ name: item.productName, qty: item.quantity, total: item.quantity * item.priceAtPurchase });
        }
        return acc;
    }, [] as { name: string, qty: number, total: number }[]);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#1a3a3d] font-[family-name:var(--font-playfair)]">Minhas Finanças</h1>
                    <p className="text-[var(--color-text-muted)]">Acompanhe seus rendimentos e vendas do ciclo.</p>
                </div>
                <Button variant="outline" leftIcon={<Download size={18} />}>
                    Baixar Relatório
                </Button>
            </div>

            {/* Cards de Resumo */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 border-l-4 border-l-green-500 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <DollarSign size={20} />
                        </div>
                        <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Ciclo Atual</span>
                    </div>
                    <p className="text-sm font-bold text-[var(--color-text-muted)] uppercase tracking-wider">A Receber</p>
                    <h3 className="text-3xl font-bold text-[#1a3a3d]">R$ {totalSales.toFixed(2)}</h3>
                </Card>

                <Card className="p-6 border-l-4 border-l-blue-500 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                            <Package size={20} />
                        </div>
                    </div>
                    <p className="text-sm font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Itens Vendidos</p>
                    <h3 className="text-3xl font-bold text-[#1a3a3d]">{itemsCount} <span className="text-sm font-normal text-gray-400">un</span></h3>
                </Card>

                <Card className="p-6 border-l-4 border-l-orange-400 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                            <Star size={20} className="fill-current" />
                        </div>
                        <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">+4 novos</span>
                    </div>
                    <p className="text-sm font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Avaliação Média</p>
                    <h3 className="text-3xl font-bold text-[#1a3a3d]">4.9 <span className="text-sm text-gray-400">/ 5.0</span></h3>
                </Card>
            </div>

            {/* Detalhe por Produto */}
            <Card className="overflow-hidden">
                <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                    <h3 className="font-bold text-lg text-[#1a3a3d]">Vendas por Produto</h3>
                </div>
                <div className="divide-y divide-gray-100">
                    {salesByProduct.length > 0 ? salesByProduct.map((prod, idx) => (
                        <div key={idx} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                            <span className="font-medium text-[#1a3a3d]">{prod.name}</span>
                            <div className="text-right">
                                <span className="block font-bold text-[#1a3a3d]">R$ {prod.total.toFixed(2)}</span>
                                <span className="text-xs text-[var(--color-text-muted)]">{prod.qty} unidades</span>
                            </div>
                        </div>
                    )) : (
                        <div className="p-8 text-center text-gray-400">
                            Nenhuma venda registrada neste ciclo ainda.
                        </div>
                    )}
                </div>
            </Card>

            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 flex gap-4 items-start">
                <TrendingUp className="text-indigo-600 mt-1" size={24} />
                <div>
                    <h4 className="font-bold text-indigo-900 mb-1">Dica para aumentar suas vendas</h4>
                    <p className="text-indigo-800 text-sm">
                        Clientes estão buscando muito por <strong>Hortelã</strong> e <strong>Couve</strong> nesta semana.
                        Que tal plantar para o próximo ciclo?
                    </p>
                </div>
            </div>
        </div>
    );
}
