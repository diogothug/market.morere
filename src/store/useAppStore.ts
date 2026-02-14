import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// --- Types ---

export type Producer = {
    id: string;
    name: string;
    location: string;
    story: string;
    joinedDate: string;
    image: string; // Placeholder or emoji
    productsCount: number;
    rating: number;
};

export type Product = {
    id: string;
    producerId: string;
    name: string;
    description: string;
    price: number;
    unit: string;
    image: string;
    category: string;
    stock: number; // Estoque Disponível no Ciclo Atual
};

export type Cycle = {
    id: string;
    alias: string;
    openDate: string;
    closeDate: string;
    deliveryDate: string;
    status: 'OPEN' | 'CLOSED' | 'FULFILLING' | 'COMPLETED';
};

export type OrderItem = {
    productId: string;
    quantity: number;
    priceAtPurchase: number;
    productName: string; // Snapshot
    producerId: string;
};

export type Order = {
    id: string;
    customerName: string;
    items: OrderItem[];
    total: number;
    status: 'PENDING' | 'CONFIRMED' | 'SEPARATED' | 'DELIVERED';
    createdAt: string;
    isSubscription: boolean; // Flag de Assinatura
};

interface AppState {
    producers: Producer[];
    products: Product[];
    cycles: Cycle[];
    orders: Order[];

    // Actions
    addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => void;
    addProducer: (producer: Producer) => void;
    addProduct: (product: Product) => void;
    updateStock: (productId: string, quantityChange: number) => void;
    createCycle: (cycle: Omit<Cycle, 'id'>) => void;
    updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

// --- Seeds (Dados Iniciais com Alma) ---

const SEED_PRODUCERS: Producer[] = [
    {
        id: 'p1',
        name: 'Dona Marly',
        location: 'Sítio Boa Esperança (Bainema)',
        story: 'Dona Marly cultiva hortaliças sem veneno há 20 anos. "Minhas plantas são como filhos", diz ela.',
        joinedDate: '2024-01-15',
        image: '👩‍🌾',
        productsCount: 12,
        rating: 4.9
    },
    {
        id: 'p2',
        name: 'Seu João do Mel',
        location: 'Apiário Ouro (Morere)',
        story: 'O mel de Seu João é colhido respeitando o ciclo das abelhas Uruçu. Doçura pura da mata atlântica.',
        joinedDate: '2024-02-10',
        image: '👨‍🌾',
        productsCount: 5,
        rating: 5.0
    },
    {
        id: 'p3',
        name: 'Horta Comunitária',
        location: 'Centro de Morere',
        story: 'Projeto social que emprega 5 jovens da comunidade. Todo o lucro é reinvestido na escola local.',
        joinedDate: '2024-03-01',
        image: '🌱',
        productsCount: 8,
        rating: 4.8
    }
];

const SEED_PRODUCTS: Product[] = [
    { id: 'prod1', producerId: 'p1', name: 'Alface Crespa (Maço)', description: 'Colhida na manhã da entrega. Frescor incomparável.', price: 4.50, unit: 'UN', category: 'Verduras', image: '/images/lettuce.jpg', stock: 15 },
    { id: 'prod2', producerId: 'p1', name: 'Rúcula Selvagem', description: 'Sabor picante e marcante. Perfeita para saladas e pizzas.', price: 5.00, unit: 'UN', category: 'Verduras', image: '/images/arugula.jpg', stock: 8 },
    { id: 'prod3', producerId: 'p2', name: 'Mel de Uruçu (250g)', description: 'Ouro líquido. Produção limitada e artesanal.', price: 35.00, unit: 'UN', category: 'Mercearia', image: '/images/honey.jpg', stock: 5 }, // Estoque Baixo!
    { id: 'prod4', producerId: 'p3', name: 'Ovos Caipira (Dúzia)', description: 'Gemas alaranjadas de galinhas felizes e livres.', price: 18.00, unit: 'DZ', category: 'Ovos', image: '/images/eggs.jpg', stock: 20 },
    { id: 'prod5', producerId: 'p1', name: 'Coentro Cheiroso', description: 'O tempero da nossa terra. Cultivado com amor.', price: 3.00, unit: 'MAÇO', category: 'Temperos', image: '/images/cilantro.jpg', stock: 30 },
];

const SEED_CYCLES: Cycle[] = [
    {
        id: 'c1',
        alias: 'Ciclo 16 - Semana Santa',
        openDate: new Date().toISOString(),
        closeDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // +7 dias
        deliveryDate: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'OPEN'
    }
];

// --- Store Implementation ---

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            producers: SEED_PRODUCERS,
            products: SEED_PRODUCTS,
            cycles: SEED_CYCLES,
            orders: [],

            addOrder: (orderData) => set((state) => {
                const newOrder: Order = {
                    ...orderData,
                    id: `ord_${Date.now()}`,
                    status: 'PENDING',
                    createdAt: new Date().toISOString(),
                };

                // Debitar Estoque
                const updatedProducts = state.products.map(p => {
                    const item = orderData.items.find(i => i.productId === p.id);
                    if (item) {
                        return { ...p, stock: Math.max(0, p.stock - item.quantity) };
                    }
                    return p;
                });

                return {
                    orders: [newOrder, ...state.orders],
                    products: updatedProducts
                };
            }),

            addProducer: (producer) => set((state) => ({ producers: [...state.producers, producer] })),

            addProduct: (product) => set((state) => ({ products: [...state.products, product] })),

            updateStock: (productId, qty) => set((state) => ({
                products: state.products.map(p => p.id === productId ? { ...p, stock: p.stock + qty } : p)
            })),

            createCycle: (cycleData) => set((state) => ({
                cycles: [{ ...cycleData, id: `cyc_${Date.now()}` }, ...state.cycles]
            })),

            updateOrderStatus: (orderId, status) => set((state) => ({
                orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
            })),
        }),
        {
            name: 'morere-prod-storage', // Key no LocalStorage
            storage: createJSONStorage(() => localStorage),
            skipHydration: true, // Evitar mismatch no SSR (Next.js)
        }
    )
);
