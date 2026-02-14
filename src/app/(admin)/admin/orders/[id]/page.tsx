'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, CheckCircle, Package } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/context/ToastContext';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';

export default function OrderPickingPage({ params }: { params: { id: string } }) {
    const { orders, updateOrderStatus } = useAppStore();
    const router = useRouter();
    const [hydrated, setHydrated] = useState(false);
    const [checkedItems, setCheckedItems] = useState<string[]>([]);

    useEffect(() => setHydrated(true), []);

    if (!hydrated) return null;

    const order = orders.find(o => o.id === params.id);
    if (!order) return <div>Pedido não encontrado</div>;

    const toggle = (id: string) => {
        setCheckedItems(prev => prev.includes(id)
            ? prev.filter(i => i !== id)
            : [...prev, id]
        );
    };

    const isComplete = checkedItems.length === order.items.length && order.items.length > 0;

    return (
        <div className="container-custom py-8">
            <Link href="/admin/orders" className="flex items-center gap-2 mb-6 text-gray-500">
                <ArrowLeft size={18} /> Voltar
            </Link>

            <h1 className="text-2xl font-bold mb-4">Pedido #{order.id}</h1>

            <div className="space-y-2 mb-8">
                {order.items.map((item, idx) => {
                    const itemId = item.productId + idx;
                    const isChecked = checkedItems.includes(itemId);
                    return (
                        <div
                            key={itemId}
                            onClick={() => toggle(itemId)}
                            className={`p-4 border rounded cursor-pointer flex justify-between ${isChecked ? 'bg-green-50' : 'bg-white'}`}
                        >
                            <span className={isChecked ? 'line-through' : ''}>{item.productName}</span>
                            <span className="font-bold">{item.quantity} un</span>
                        </div>
                    );
                })}
            </div>

            <Button
                disabled={!isComplete}
                onClick={() => {
                    updateOrderStatus(order.id, 'SEPARATED');
                    router.push('/admin/orders');
                }}
                className="w-full"
            >
                Finalizar
            </Button>
        </div>
    );
}
