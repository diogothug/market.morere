import { ProductForm } from '@/components/producer/ProductForm';

export default function NewProductPage() {
    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-primary)] mb-8">
                Cadastrar Novo Produto
            </h1>
            <ProductForm />
        </main>
    );
}
