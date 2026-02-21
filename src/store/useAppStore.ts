import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// --- Types v2.0 ---

export interface Producer {
    id: string;
    name: string;
    location: string;
    story: string; // "Produtor da Vila há 10 anos"
    phone: string;
    pix: string;
    verified: boolean; // Selo de confiança
    joinedDate: string;
    image?: string; // Emoji ou URL de avatar
}

export interface Product {
    id: string;
    producerId: string;
    name: string;
    description: string;
    category: string;
    price: number; // Preço ao consumidor
    unit: string;
    image?: string;
    stock: number; // Quantidade disponível
}

export interface Offer {
    id: string;
    producerId: string;
    productName: string; // "Pão de Fermentação Natural"
    description: string; // "Saiu do forno agora, quentinho."
    price: number;
    unit: string; // "un", "kg", "maço"
    initialQuantity: number;
    availableQuantity: number;
    createdAt: string; // ISO Date
    expiresAt?: string; // ISO Date (fim do dia geralmente)
    imageUrl?: string;
    type: 'FRESH' | 'PROMO' | 'PRE_ORDER'; // Fresco, Sobra/Promo, Encomenda
    status: 'ACTIVE' | 'SOLD_OUT' | 'EXPIRED';
}

export interface Cycle {
    id: string;
    alias: string;
    openDate: string;
    closeDate: string;
    deliveryDate: string;
    status: 'DRAFT' | 'OPEN' | 'CLOSED' | 'FULFILLING' | 'COMPLETED';
}

export interface Demand {
    id: string;
    userId: string;
    productTerm: string; // "Robalo", "Manga"
    createdAt: string;
    status: 'OPEN' | 'FULFILLED';
}

export interface OrderItem {
    offerId: string;
    productName: string;
    quantity: number;
    price: number;
    priceAtPurchase: number; // Preço no momento da compra
    producerId: string;
}

export interface Order {
    id: string;
    userId: string;
    customerName: string;
    items: OrderItem[];
    total: number;
    status: 'PENDING' | 'CONFIRMED' | 'DELIVERED';
    createdAt: string;
    isSubscription: boolean; // Legado v1.3, manter por compatibilidade
}

interface AppState {
    producers: Producer[];
    products: Product[];
    offers: Offer[];
    cycles: Cycle[];
    demands: Demand[];
    orders: Order[];
    currentUser: { id: string; name: string; impactStats: { familiesHelped: number } } | null;

    // Actions
    addOffer: (offer: Omit<Offer, 'id' | 'createdAt' | 'status'>) => void;
    addDemand: (term: string) => void;
    addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status' | 'customerName'>) => void;
    updateOfferStock: (offerId: string, quantityObj: number) => void; // quantityObj = qtd comprada
    updateOrderStatus: (orderId: string, status: string) => void;
    registerUser: (name: string) => void;
}

// --- Seeds v2.0 ---

const SEED_PRODUCERS: Producer[] = [
    {
        id: 'p1',
        name: 'Dona Marly',
        location: 'Caminho da Praia',
        story: 'Faz pão e bolo de aipim toda tarde.',
        phone: '7599999999',
        pix: 'marly@pix',
        verified: true,
        joinedDate: '2023-01-15',
        image: '👩‍🌾',
    },
    {
        id: 'p2',
        name: 'Seu Zé Pescador',
        location: 'Porto de Cima',
        story: 'Pescada fresca do dia. Só vendo o que pesco.',
        phone: '7588888888',
        pix: 'ze@pix',
        verified: true,
        joinedDate: '2023-02-20',
        image: '🎣',
    },
    {
        id: 'p3',
        name: 'Horta do Val',
        location: 'Bainema',
        story: 'Verduras sem veneno. Colho na hora.',
        phone: '7577777777',
        pix: 'val@pix',
        verified: false,
        joinedDate: '2023-05-10',
        image: '🌱',
    }
];

const SEED_PRODUCTS: Product[] = [
    {
        id: 'sp1',
        producerId: 'p1',
        name: 'Bolo de Aipim',
        description: 'Receita da vovó, saído do forno.',
        category: 'Padaria',
        price: 15.00,
        unit: 'un',
        stock: 5,
        image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=500&auto=format&fit=crop',
    },
    {
        id: 'sp2',
        producerId: 'p2',
        name: 'Vermelho Cioba',
        description: 'Pesca da manhã. Peixe médio/grande.',
        category: 'Pescados',
        price: 35.00,
        unit: 'kg',
        stock: 8,
        image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?q=80&w=500&auto=format&fit=crop',
    },
    {
        id: 'sp3',
        producerId: 'p3',
        name: 'Rúcula Orgânica',
        description: 'Maço grande. Colhida na hora.',
        category: 'Hortifruti',
        price: 3.50,
        unit: 'maço',
        stock: 10,
        image: 'https://images.unsplash.com/photo-1506484381205-f7945b68db56?q=80&w=500&auto=format&fit=crop',
    },
    {
        id: 'sp4',
        producerId: 'p1',
        name: 'Pão de Fermentação Natural',
        description: 'Leva 24h para fermentar. Vale a pena esperar.',
        category: 'Padaria',
        price: 18.00,
        unit: 'un',
        stock: 3,
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=500&auto=format&fit=crop',
    },
];

const SEED_OFFERS: Offer[] = [
    {
        id: 'o1',
        producerId: 'p1',
        productName: 'Bolo de Aipim',
        description: 'Saiu do forno agora (16h). Ainda quente.',
        price: 15.00,
        unit: 'un',
        initialQuantity: 5,
        availableQuantity: 3,
        createdAt: new Date().toISOString(), // Hoje
        type: 'FRESH',
        status: 'ACTIVE',
    },
    {
        id: 'o2',
        producerId: 'p2',
        productName: 'Vermelho Cioba',
        description: 'Pesca da manhã. Peixe médio/grande.',
        price: 35.00,
        unit: 'kg',
        initialQuantity: 10,
        availableQuantity: 8,
        createdAt: new Date().toISOString(),
        type: 'FRESH',
        status: 'ACTIVE',
    },
    {
        id: 'o3',
        producerId: 'p3',
        productName: 'Rúcula',
        description: 'Maço grande. Colhi demais, promoção pra não estragar.',
        price: 3.50,
        unit: 'maço',
        initialQuantity: 10,
        availableQuantity: 10,
        createdAt: new Date().toISOString(),
        type: 'PROMO', // Feature "Sobra"
        status: 'ACTIVE',
    }
];

const SEED_CYCLES: Cycle[] = [
    {
        id: 'sc1',
        alias: 'Ciclo 05/Fev - Semana de Carnaval',
        openDate: '2026-02-02T08:00:00',
        closeDate: '2026-02-04T22:00:00',
        deliveryDate: '2026-02-06T10:00:00',
        status: 'OPEN',
    },
    {
        id: 'sc2',
        alias: 'Ciclo 12/Fev',
        openDate: '2026-02-09T08:00:00',
        closeDate: '2026-02-11T22:00:00',
        deliveryDate: '2026-02-13T10:00:00',
        status: 'DRAFT',
    },
];

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            producers: SEED_PRODUCERS,
            products: SEED_PRODUCTS,
            offers: SEED_OFFERS,
            cycles: SEED_CYCLES,
            demands: [],
            orders: [],
            currentUser: { id: 'u1', name: 'Visitante', impactStats: { familiesHelped: 0 } },

            addOffer: (offer) => set((state) => ({
                offers: [
                    {
                        ...offer,
                        id: Math.random().toString(36).substr(2, 9),
                        createdAt: new Date().toISOString(),
                        status: 'ACTIVE'
                    },
                    ...state.offers
                ]
            })),

            addDemand: (term) => set((state) => ({
                demands: [
                    ...state.demands,
                    {
                        id: Math.random().toString(36).substr(2, 9),
                        userId: state.currentUser?.id || 'anon',
                        productTerm: term,
                        createdAt: new Date().toISOString(),
                        status: 'OPEN'
                    }
                ]
            })),

            addOrder: (orderData) => {
                const state = get();
                const newOrder: Order = {
                    id: Math.random().toString(36).substr(2, 9),
                    ...orderData,
                    customerName: state.currentUser?.name || 'Cliente',
                    userId: state.currentUser?.id || 'anon',
                    createdAt: new Date().toISOString(),
                    status: 'PENDING',
                    // Garantir priceAtPurchase nos items
                    items: orderData.items.map(item => ({
                        ...item,
                        priceAtPurchase: item.priceAtPurchase ?? item.price,
                    })),
                };

                // Atualizar estoque de offers
                const updatedOffers = state.offers.map(offer => {
                    const item = orderData.items.find(i => i.offerId === offer.id);
                    if (item) {
                        const newQty = offer.availableQuantity - item.quantity;
                        return {
                            ...offer,
                            availableQuantity: newQty,
                            status: newQty <= 0 ? 'SOLD_OUT' : offer.status
                        } as Offer;
                    }
                    return offer;
                });

                // Atualizar estoque de products
                const updatedProducts = state.products.map(product => {
                    const item = orderData.items.find(i => i.offerId === product.id);
                    if (item) {
                        return {
                            ...product,
                            stock: Math.max(0, product.stock - item.quantity),
                        };
                    }
                    return product;
                });

                set({
                    orders: [newOrder, ...state.orders],
                    offers: updatedOffers,
                    products: updatedProducts,
                });
            },

            updateOfferStock: (offerId, qty) => set((state) => ({
                offers: state.offers.map(o => o.id === offerId ? { ...o, availableQuantity: o.availableQuantity - qty } : o)
            })),

            updateOrderStatus: (orderId, status) => set((state) => ({
                orders: state.orders.map(o => o.id === orderId ? { ...o, status: status as Order['status'] } : o)
            })),

            registerUser: (name) => set({ currentUser: { id: 'u1', name, impactStats: { familiesHelped: 0 } } })
        }),
        {
            name: 'morere-store-v2', // Novo namespace para v2
        }
    )
);
