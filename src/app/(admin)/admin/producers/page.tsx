import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { User, MapPin, Phone, Star, MoreHorizontal } from 'lucide-react';
import { MOCK_PRODUCTS } from '@/lib/mocks';

// Extrair produtores únicos dos produtos mockados
const PRODUCERS = [
    { id: 'p1', name: 'Sítio Boa Vista', location: 'Morere - Centro', phone: '(75) 99999-1234', rating: 4.8, products: 12, joined: 'Jan 2024' },
    { id: 'p2', name: 'Horta da Dona Maria', location: 'Morere - Bainema', phone: '(75) 99999-5678', rating: 5.0, products: 8, joined: 'Fev 2024' },
    { id: 'p3', name: 'Apiário Ouro', location: 'Boipeba', phone: '(75) 99999-9012', rating: 4.9, products: 5, joined: 'Mar 2024' },
];

export default function AdminProducersPage() {
    return (
        <div className="container-custom py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-[#1a3a3d]">Produtores Parceiros</h1>
                    <p className="text-[var(--color-text-muted)]">Gerencie os fornecedores cadastrados na plataforma.</p>
                </div>
                <Button variant="outline">Convidar Produtor</Button>
            </div>

            <div className="grid gap-4">
                {PRODUCERS.map(producer => (
                    <Card key={producer.id} className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                <User size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-[#1a3a3d]">{producer.name}</h3>
                                <div className="flex flex-wrap gap-4 text-sm text-[var(--color-text-muted)] mt-1">
                                    <span className="flex items-center gap-1"><MapPin size={14} /> {producer.location}</span>
                                    <span className="flex items-center gap-1"><Phone size={14} /> {producer.phone}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-4 md:pt-0 mt-2 md:mt-0">
                            <div className="text-center">
                                <p className="text-xs font-bold text-[var(--color-text-muted)] uppercase">Produtos</p>
                                <p className="font-bold text-[#1a3a3d]">{producer.products}</p>
                            </div>
                            <div className="text-center">
                                <p className="text-xs font-bold text-[var(--color-text-muted)] uppercase">Avaliação</p>
                                <div className="flex items-center gap-1 font-bold text-[#1a3a3d]">
                                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                    {producer.rating}
                                </div>
                            </div>
                            <Button variant="ghost" size="sm">
                                <MoreHorizontal size={20} />
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
