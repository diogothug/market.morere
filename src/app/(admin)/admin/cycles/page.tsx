import { MOCK_CYCLES } from '@/lib/mocks';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, Edit, Trash2, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import clsx from 'clsx';
import { CycleStatus } from '@/lib/types';

const statusConfig: Record<CycleStatus, { label: string; bg: string; text: string; icon: any }> = {
    DRAFT: { label: 'Rascunho', bg: 'bg-gray-100', text: 'text-gray-600', icon: Clock },
    OPEN: { label: 'Aberto', bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
    CLOSED: { label: 'Fechado', bg: 'bg-red-100', text: 'text-red-700', icon: AlertTriangle },
    FULFILLING: { label: 'Em Separação', bg: 'bg-yellow-100', text: 'text-yellow-800', icon: ClipboardListIcon },
    COMPLETED: { label: 'Concluído', bg: 'bg-blue-100', text: 'text-blue-700', icon: CheckCircle },
};

// Fix icon import for FULFILLING
import { ClipboardList as ClipboardListIcon } from 'lucide-react';

export default function CyclesPage() {
    return (
        <div className="container-custom py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-[#1a3a3d]">Ciclos de Venda</h1>
                    <p className="text-[var(--color-text-muted)]">Gerencie os períodos de oferta e entrega.</p>
                </div>
                <Link href="/admin/cycles/new">
                    <Button leftIcon={<Plus size={18} />}>Novo Ciclo</Button>
                </Link>
            </div>

            <div className="grid gap-4">
                {MOCK_CYCLES.map((cycle) => {
                    const status = statusConfig[cycle.status];
                    const StatusIcon = status.icon;

                    return (
                        <Card key={cycle.id} variant="flat" className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-[#4fd1c5] transition-colors">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-xl font-bold text-[#1a3a3d]">{cycle.alias}</h3>
                                    <span className={clsx('px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5', status.bg, status.text)}>
                                        <StatusIcon size={12} />
                                        {status.label}
                                    </span>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4 text-sm text-[var(--color-text-muted)]">
                                    <div className="flex items-center gap-1.5">
                                        <span className="font-semibold">Abertura:</span>
                                        {cycle.ordersOpen.toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="font-semibold">Fechamento:</span>
                                        {cycle.ordersClose.toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="font-semibold text-[var(--color-primary)]">Entrega:</span>
                                        {cycle.deliveryDate.toLocaleDateString()}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 w-full md:w-auto">
                                <Button variant="outline" size="sm" leftIcon={<Edit size={16} />}>
                                    Editar
                                </Button>
                                {cycle.status === 'OPEN' && (
                                    <Button variant="secondary" size="sm">
                                        Fechar Ciclo
                                    </Button>
                                )}
                                {cycle.status === 'DRAFT' && (
                                    <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                                        <Trash2 size={18} />
                                    </Button>
                                )}
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
