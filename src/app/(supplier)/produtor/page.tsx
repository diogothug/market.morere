import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function SupplierDashboard() {
    return (
        <div className="container py-12 flex justify-center">
            <Card className="max-w-md w-full text-center py-12">
                <h1 className="text-2xl font-bold mb-4">Portal do Produtor</h1>
                <p className="mb-8 text-[var(--color-text-muted)]">
                    Acesse para gerenciar seus produtos e disponibilidades da semana.
                </p>
                <div className="space-y-4">
                    <Button className="w-full">Entrar</Button>
                    <Button variant="ghost" className="w-full">Cadastrar-se como Produtor</Button>
                </div>
            </Card>
        </div>
    );
}
