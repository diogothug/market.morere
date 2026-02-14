import { MOCK_CYCLES, MOCK_PRODUCTS, MOCK_AVAILABILITY } from '@/lib/mocks';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Package, Truck, DollarSign, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ProducerDashboard() {
    const PRODUCER_ID = 'p1';

    const myProducts = MOCK_PRODUCTS.filter(p => p.producerId === PRODUCER_ID);
    const activeCycle = MOCK_CYCLES.find(c => c.status === 'OPEN');

    const myAvailability = MOCK_AVAILABILITY.filter(a => a.cycleId === activeCycle?.id && myProducts.some(p => p.id === a.productId));
    const totalReservations = myAvailability.reduce((acc, curr) => acc + curr.qtyReserved, 0);
    const estimatedRevenue = myAvailability.reduce((acc, curr) => acc + (curr.qtyReserved * curr.price), 0);

    const stats = [
        {
            label: 'Próxima Entrega',
            value: activeCycle?.deliveryDate.toLocaleDateString('pt-BR') || '—',
            icon: Truck,
            color: 'text-[var(--color-primary)]',
            bg: 'bg-[var(--color-primary)]/10',
            border: 'border-[var(--color-primary)]',
        },
        {
            label: 'Itens Reservados',
            value: totalReservations.toString(),
            subtitle: 'Ciclo Atual',
            icon: Package,
            color: 'text-blue-600',
            bg: 'bg-blue-50',
            border: 'border-blue-500',
        },
        {
            label: 'Faturamento Est.',
            value: `R$ ${estimatedRevenue.toFixed(2)}`,
            icon: DollarSign,
            color: 'text-amber-600',
            bg: 'bg-amber-50',
            border: 'border-amber-500',
        },
        {
            label: 'Status do Ciclo',
            value: activeCycle?.status || '—',
            icon: Clock,
            color: 'text-emerald-600',
            bg: 'bg-emerald-50',
            border: 'border-emerald-500',
            isBadge: true,
        },
    ];

    return (
        <main className="p-6 md:p-8 max-w-6xl">
            <header className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-primary)]">
                    Visão Geral
                </h1>
                <p className="text-[var(--color-text-muted)] text-sm mt-1">
                    Bem-vindo ao ciclo <span className="font-medium text-[var(--color-text-main)]">{activeCycle?.alias}</span>
                </p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {stats.map((stat) => (
                    <Card key={stat.label} variant="flat" className={`p-5 border-l-4 ${stat.border}`}>
                        <div className="flex items-start gap-3">
                            <div className={`p-2.5 rounded-lg ${stat.bg} ${stat.color}`}>
                                <stat.icon size={20} />
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs text-[var(--color-text-muted)] font-medium mb-1">{stat.label}</p>
                                {stat.isBadge ? (
                                    <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
                                        {stat.value}
                                    </span>
                                ) : (
                                    <p className="text-xl font-bold text-[var(--color-text-main)] truncate">{stat.value}</p>
                                )}
                                {stat.subtitle && (
                                    <span className={`text-[10px] font-semibold ${stat.color} mt-0.5 block`}>{stat.subtitle}</span>
                                )}
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card variant="flat" className="p-0 overflow-hidden">
                    <div className="px-5 py-4 border-b border-[var(--color-border)] flex justify-between items-center">
                        <h2 className="font-bold text-[var(--color-text-main)]">Meus Produtos</h2>
                        <Link href="/producer/products">
                            <Button variant="ghost" size="sm">
                                Ver Todos <ArrowRight size={14} />
                            </Button>
                        </Link>
                    </div>
                    <div className="divide-y divide-[var(--color-border)]">
                        {myProducts.slice(0, 3).map(product => (
                            <div key={product.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50/80 transition-colors">
                                <div className="w-11 h-11 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    {product.image && <img src={product.image} alt="" className="w-full h-full object-cover" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-sm text-[var(--color-text-main)] truncate">{product.name}</p>
                                    <p className="text-xs text-[var(--color-text-muted)]">R$ {product.basePrice.toFixed(2)} / {product.unit}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card variant="flat" className="p-6 bg-gradient-to-br from-[var(--color-primary)] to-[#1a3a3d] text-white border-0">
                    <h2 className="text-lg font-bold mb-3 !text-white">Avisos da Curadoria</h2>
                    <p className="opacity-85 mb-6 text-sm leading-relaxed text-white/90">
                        O ciclo de carnaval está aberto! Não esqueça de atualizar sua disponibilidade até quarta-feira às 22h.
                    </p>
                    <Link href="/producer/availability">
                        <Button variant="secondary" className="bg-white text-[var(--color-primary)] border-none hover:bg-white/90">
                            Atualizar Disponibilidade
                        </Button>
                    </Link>
                </Card>
            </div>
        </main>
    );
}
