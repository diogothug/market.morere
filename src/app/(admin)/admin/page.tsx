'use client';

import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { DollarSign, ShoppingBag, Truck, Users, ArrowUpRight, Heart, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
    const { orders, cycles, producers } = useAppStore();
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        setHydrated(true);
    }, []);

    if (!hydrated) return null;

    const activeCycle = cycles.find(c => c.status === 'OPEN');

    // Calculate Metrics reais
    const totalSales = orders.reduce((acc, curr) => acc + curr.total, 0);
    const pendingOrders = orders.filter(o => o.status === 'PENDING').length;
    const confirmedOrders = orders.filter(o => o.status === 'CONFIRMED' || o.status === 'PENDING').length; // Simplificação para demo
    const averageTicket = orders.length > 0 ? totalSales / orders.length : 0;
    const subscribersCount = orders.filter(o => o.isSubscription).length;

    // Métricas de Impacto (Simuladas baseadas em vendas reais)
    const familiesSupported = producers.length; // Quantos produtores ativos
    const incomeGenerated = totalSales * 0.9; // 90% para o produtor

    return (
        <div className="container-custom py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-[#1a3a3d]">Painel de Impacto</h1>
                    <p className="text-[var(--color-text-muted)]">Gestão transparente e focada na comunidade.</p>
                </div>
                <Link href="/admin/cycles/new">
                    <Button>Novo Ciclo</Button>
                </Link>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">

                {/* Vendas Totais -> Renda Gerada */}
                <Card className="p-6 flex items-center gap-4 border-l-4 border-l-[#4fd1c5] bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 rounded-full bg-[#4fd1c5]/10 flex items-center justify-center text-[#4fd1c5]">
                        <Heart size={24} className="animate-pulse-slow" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Renda p/ Comunidade</p>
                        <h3 className="text-2xl font-bold text-[#1a3a3d]">R$ {incomeGenerated.toFixed(2)}</h3>
                        <p className="text-[10px] text-green-600 font-medium">90% do valor bruto</p>
                    </div>
                </Card>

                {/* Pedidos -> Foco em Assinantes */}
                <Card className="p-6 flex items-center gap-4 border-l-4 border-l-blue-400 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                        <ShoppingBag size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Pedidos do Ciclo</p>
                        <h3 className="text-2xl font-bold text-[#1a3a3d]">{orders.length}</h3>
                        <p className="text-xs text-blue-600 flex items-center gap-1 font-semibold">
                            {subscribersCount > 0 ? (
                                <><Heart size={10} className="fill-blue-600" /> {subscribersCount} Assinantes</>
                            ) : (
                                "Nenhum assinante ainda"
                            )}
                        </p>
                    </div>
                </Card>

                {/* Produtores */}
                <Card className="p-6 flex items-center gap-4 border-l-4 border-l-yellow-400 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Famílias Apoiadas</p>
                        <h3 className="text-2xl font-bold text-[#1a3a3d]">{familiesSupported}</h3>
                        <Link href="/admin/producers" className="text-xs text-yellow-700 hover:underline">
                            Ver lista ativa
                        </Link>
                    </div>
                </Card>

                {/* Ticket Médio */}
                <Card className="p-6 flex items-center gap-4 border-l-4 border-l-purple-400 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Ticket Médio</p>
                        <h3 className="text-2xl font-bold text-[#1a3a3d]">{averageTicket > 0 ? `R$ ${averageTicket.toFixed(2)}` : '-'}</h3>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Active Cycle */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-bold text-[#1a3a3d] flex items-center gap-2">
                        <span className="w-2 h-8 bg-[#4fd1c5] rounded-full"></span>
                        Ciclo Atual
                    </h2>

                    {activeCycle ? (
                        <Card className="p-8 border-[#4fd1c5] border-2 relative overflow-hidden bg-white">
                            <div className="absolute top-0 right-0 p-4 opacity-5">
                                <DollarSign size={180} />
                            </div>
                            <div className="relative z-10">
                                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase mb-4 inline-block shadow-sm">
                                    Vendas Abertas
                                </span>
                                <h3 className="text-3xl font-bold text-[#1a3a3d] mb-2">{activeCycle.alias}</h3>
                                <div className="flex items-center gap-6 text-[var(--color-text-muted)] mb-8 mt-4">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider opacity-70">Encerramento</p>
                                        <p className="text-lg font-bold text-[#1a3a3d]">{new Date(activeCycle.closeDate).toLocaleDateString()}</p>
                                    </div>
                                    <div className="w-px h-8 bg-gray-200"></div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider opacity-70">Entrega Prevista</p>
                                        <p className="text-lg font-bold text-[#1a3a3d]">{new Date(activeCycle.deliveryDate).toLocaleDateString()}</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <Link href="/admin/orders">
                                        <Button leftIcon={<ShoppingBag size={18} />} className="shadow-lg hover:shadow-xl transition-shadow">
                                            Gerenciar Pedidos ({orders.length})
                                        </Button>
                                    </Link>
                                    <Link href="/admin/cycles">
                                        <Button variant="outline">Detalhes do Ciclo</Button>
                                    </Link>
                                </div>
                            </div>
                        </Card>
                    ) : (
                        <Card className="p-12 text-center bg-gray-50 border-dashed border-2">
                            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                                <ShoppingBag size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-600">Nenhum ciclo ativo</h3>
                            <p className="text-gray-500 mb-6">Comece um novo ciclo para liberar as vendas.</p>
                            <Link href="/admin/cycles/new">
                                <Button>Iniciar Novo Ciclo</Button>
                            </Link>
                        </Card>
                    )}
                </div>

                {/* Recent Activity (Orders) */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-[#1a3a3d]">Pedidos Recentes</h2>
                    <div className="space-y-4">
                        {orders.slice(0, 5).map((order) => (
                            <div key={order.id} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm transition-all hover:scale-[1.02] cursor-default">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${order.isSubscription ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                                    {order.isSubscription ? <Heart size={16} className="fill-current" /> : <ShoppingBag size={16} />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-[#1a3a3d] truncate">{order.customerName}</p>
                                    <p className="text-xs text-[var(--color-text-muted)]">
                                        {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {order.items.length} itens
                                    </p>
                                </div>
                                <span className="text-sm font-bold text-[var(--color-primary)]">
                                    R$ {order.total.toFixed(2)}
                                </span>
                            </div>
                        ))}
                        {orders.length === 0 && (
                            <p className="text-sm text-gray-400 text-center py-4">Nenhum pedido recente.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
