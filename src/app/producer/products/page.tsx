import { MOCK_PRODUCTS } from '@/lib/mocks';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function ProducerProductsPage() {
    const PRODUCER_ID = 'p1';
    const myProducts = MOCK_PRODUCTS.filter(p => p.producerId === PRODUCER_ID);

    return (
        <main className="p-6 md:p-8 max-w-5xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-primary)]">
                        Meus Produtos
                    </h1>
                    <p className="text-sm text-[var(--color-text-muted)] mt-1">Gerencie seu catálogo de produtos.</p>
                </div>
                <Link href="/producer/products/new">
                    <Button leftIcon={<Plus size={16} />} size="sm">
                        Novo Produto
                    </Button>
                </Link>
            </div>

            <div className="space-y-3">
                {myProducts.map((product) => (
                    <Card key={product.id} variant="flat" className="p-4 flex flex-col md:flex-row items-center gap-5 group hover:shadow-md transition-shadow">
                        <div className="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                            {product.image && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            )}
                        </div>

                        <div className="flex-1 text-center md:text-left min-w-0">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-secondary)] bg-amber-50 px-2 py-0.5 rounded-full">
                                {product.category}
                            </span>
                            <h3 className="font-bold text-base text-[var(--color-text-main)] mt-1.5 mb-0.5">{product.name}</h3>
                            <p className="text-[var(--color-text-muted)] text-xs truncate">{product.description}</p>
                        </div>

                        <div className="text-center md:text-right min-w-[100px]">
                            <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">Preço Base</p>
                            <p className="text-lg font-bold text-[var(--color-primary)]">R$ {product.basePrice.toFixed(2)}</p>
                            <p className="text-[10px] text-[var(--color-text-muted)]">/{product.unit}</p>
                        </div>

                        <div className="flex gap-1.5 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="sm" className="!h-9 !w-9 !p-0 text-blue-500 hover:bg-blue-50">
                                <Edit2 size={16} />
                            </Button>
                            <Button variant="ghost" size="sm" className="!h-9 !w-9 !p-0 text-red-400 hover:bg-red-50">
                                <Trash2 size={16} />
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </main>
    );
}
