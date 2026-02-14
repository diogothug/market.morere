'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/context/ToastContext';
import { useRouter } from 'next/navigation';

export default function NewCyclePage() {
    const { addToast } = useToast();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    // Default dates
    const today = new Date().toISOString().split('T')[0];

    // Auto-calculate +7 days
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    const nextWeekStr = nextWeek.toISOString().split('T')[0];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        await new Promise(r => setTimeout(r, 800)); // Simulate API
        addToast('Ciclo criado com sucesso!');
        router.push('/admin/cycles');
    };

    return (
        <div className="container-custom py-8 max-w-3xl">
            <Link href="/admin/cycles" className="flex items-center gap-2 text-[var(--color-text-muted)] hover:text-[var(--color-primary)] mb-6 transition-colors">
                <ArrowLeft size={18} />
                Voltar para Ciclos
            </Link>

            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-[#1a3a3d]">Novo Ciclo de Vendas</h1>
            </div>

            <form onSubmit={handleSubmit}>
                <Card className="p-8 space-y-6">
                    <div>
                        <label className="input-label">Nome do Ciclo (Alias)</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Ex: Ciclo 15 - Semana do Natal"
                            required
                        />
                        <p className="text-xs text-[var(--color-text-muted)] mt-1">Um nome identificável para produtores e clientes.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="input-label">Abertura dos Pedidos</label>
                            <input type="date" className="input-field" defaultValue={today} required />
                        </div>
                        <div>
                            <label className="input-label">Fechamento dos Pedidos</label>
                            <input type="date" className="input-field" defaultValue={nextWeekStr} required />
                        </div>
                    </div>

                    <div>
                        <label className="input-label text-[var(--color-primary)] font-bold">Data da Entrega</label>
                        <input type="date" className="input-field border-[var(--color-primary)]/30 focus:border-[var(--color-primary)]" required />
                        <p className="text-xs text-[var(--color-text-muted)] mt-1">Dia em que as Cestas serão entregues aos clientes.</p>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <Link href="/admin/cycles">
                            <Button variant="ghost" type="button">Cancelar</Button>
                        </Link>
                        <Button type="submit" isLoading={isLoading} leftIcon={<Save size={18} />}>
                            Criar Ciclo
                        </Button>
                    </div>
                </Card>
            </form>
        </div>
    );
}
