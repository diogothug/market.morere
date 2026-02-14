'use client';

import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Clock, Truck, Package, Heart, Filter } from 'lucide-react';
import Link from 'next/link';

const statusConfig: Record<string, { label: string; bg: string; text: string; icon: any }> = {
    PENDING: { label: 'Pendente', bg: 'bg-yellow-100', text: 'text-yellow-800', icon: Clock },
    CONFIRMED: { label: 'Confirmado', bg: 'bg-blue-100', text: 'text-blue-700', icon: Package },
    SEPARATED: { label: 'Separado', bg: 'bg-purple-100', text: 'text-purple-700', icon: CheckCircle },
    DELIVERED: { label: 'Entregue', bg: 'bg-green-100', text: 'text-green-700', icon: Truck },
    CANCELLED: { label: 'Cancelado', bg: 'bg-red-100', text: 'text-red-700', icon: CheckCircle },
};

export default function AdminOrdersPage() {
    const { orders } = useAppStore();
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        setHydrated(true);
    }, []);

    if (!hydrated) return null;

    return (
        <div className="container-custom py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-[#1a3a3d]">Pedidos & Picking</h1>
                    <p className="text-gray-500">
                        {orders.length} pedidos totais • {orders.filter(o => o.isSubscription).length} assinantes
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline"> <Filter size={16} className="mr-2" /> Filtrar</Button>
                </div>
            </div>

            <div className="grid gap-4">
                {orders.map((order) => {
                    const status = statusConfig[order.status] || statusConfig.PENDING;
                    const StatusIcon = status.icon;

                    return (
                        <Card key={order.id} variant="flat" className={`p-5 flex flex-col md:flex-row justify-between items-center gap-4 hover:border-[#4fd1c5] transition-all group ${order.isSubscription ? 'bg-green-50/50 border-green-100' : 'bg-white'}`}>
                            <div className="flex-1 w-full">
                                <div className="flex flex-wrap justify-between md:justify-start items-center gap-3 mb-2">
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-lg font-bold text-[#1a3a3d]">{order.customerName}</h3>
                                        {order.isSubscription && (
                                            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border border-green-200" title="Assinante Semanal">
                                                <Heart size={10} className="fill-green-700" /> Assinante
                                            </span>
                                        )}
                                    </div>
                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${status.bg} ${status.text}`}>
                                        <StatusIcon size={12} />
                                        {status.label}
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500 items-center">
                                    <span className="font-mono text-xs opacity-70">#{order.id.slice(-6)}</span>
                                    <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                                    <span>{order.items.length} itens</span>
                                    <span className="font-bold text-[#1a3a3d] bg-gray-50 px-2 py-0.5 rounded">R$ {order.total.toFixed(2)}</span>
                                </div>
                            </div>

                            <Link href={`/admin/orders/${order.id}`} className="w-full md:w-auto">
                                <Button className="w-full md:w-auto shadow-sm" leftIcon={<Package size={18} />}>
                                    Iniciar Picking
                                </Button>
                            </Link>
                        </Card>
                    );
                })}

                {orders.length === 0 && (
                    <div className="text-center py-20 bg-gray-50 rounded-xl border-dashed border-2 border-gray-200">
                        <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500 font-medium">Nenhum pedido recebido ainda.</p>
                        <p className="text-sm text-gray-400">Os pedidos aparecerão aqui assim que os clientes comprarem.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
