'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, Loader2, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/context/ToastContext';
import clsx from 'clsx';

interface ProductFormData {
    name: string;
    category: string;
    unit: string;
    basePrice: string;
    description: string;
    image: string;
}

export function ProductForm() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState<ProductFormData>({
        name: '',
        category: 'Hortaliças',
        unit: 'UN',
        basePrice: '',
        description: '',
        image: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulação de API
        await new Promise(resolve => setTimeout(resolve, 1000));

        console.log('Produto Criado:', {
            ...formData,
            basePrice: parseFloat(formData.basePrice),
            producerId: 'p1'
        });

        router.push('/producer/products');
        router.refresh();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
            <div className="flex items-center justify-between">
                <Link href="/producer/products" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)] flex items-center">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar
                </Link>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
                <h2 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-primary)] border-b pb-4">
                    Informações do Produto
                </h2>

                <div className="grid gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-[var(--color-text-main)] mb-1">
                            Nome do Produto
                        </label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            required
                            className="w-full rounded-md border border-gray-300 p-2 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Ex: Alface Americana"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-[var(--color-text-main)] mb-1">
                                Categoria
                            </label>
                            <select
                                name="category"
                                id="category"
                                className="w-full rounded-md border border-gray-300 p-2 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition bg-white"
                                value={formData.category}
                                onChange={handleChange}
                            >
                                <option value="Hortaliças">Hortaliças</option>
                                <option value="Frutas">Frutas</option>
                                <option value="Laticínios">Laticínios</option>
                                <option value="Processados">Processados</option>
                                <option value="Outros">Outros</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="unit" className="block text-sm font-medium text-[var(--color-text-main)] mb-1">
                                Unidade de Medida
                            </label>
                            <select
                                name="unit"
                                id="unit"
                                className="w-full rounded-md border border-gray-300 p-2 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition bg-white"
                                value={formData.unit}
                                onChange={handleChange}
                            >
                                <option value="UN">Unidade (UN)</option>
                                <option value="KG">Quilo (KG)</option>
                                <option value="MAÇO">Maço</option>
                                <option value="DUZIA">Dúzia</option>
                                <option value="LITRO">Litro</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="basePrice" className="block text-sm font-medium text-[var(--color-text-main)] mb-1">
                            Preço Base (R$)
                        </label>
                        <input
                            type="number"
                            name="basePrice"
                            id="basePrice"
                            required
                            step="0.01"
                            min="0"
                            className="w-full rounded-md border border-gray-300 p-2 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition"
                            value={formData.basePrice}
                            onChange={handleChange}
                            placeholder="0.00"
                        />
                        <p className="text-xs text-[var(--color-text-muted)] mt-1">
                            Este é o preço que você recebe. A curadoria pode aplicar margem sobre este valor.
                        </p>
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-[var(--color-text-main)] mb-1">
                            Descrição
                        </label>
                        <textarea
                            name="description"
                            id="description"
                            rows={3}
                            className="w-full rounded-md border border-gray-300 p-2 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Detalhes sobre o cultivo, sabor ou validade..."
                        />
                    </div>

                    <div>
                        <label htmlFor="image" className="block text-sm font-medium text-[var(--color-text-main)] mb-1">
                            URL da Imagem
                        </label>
                        <input
                            type="url"
                            name="image"
                            id="image"
                            className="w-full rounded-md border border-gray-300 p-2 focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] outline-none transition"
                            value={formData.image}
                            onChange={handleChange}
                            placeholder="https://..."
                        />
                        <p className="text-xs text-[var(--color-text-muted)] mt-1">
                            Use uma URL válida de imagem para exibir na vitrine.
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-4">
                <Link href="/producer/products">
                    <Button type="button" variant="ghost">Cancelar</Button>
                </Link>
                <Button type="submit" isLoading={isLoading} leftIcon={<Save size={18} />}>
                    Salvar Produto
                </Button>
            </div>
        </form>
    );
}
