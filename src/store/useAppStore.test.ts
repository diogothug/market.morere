import { describe, it, expect, beforeEach } from 'vitest';
import { useAppStore } from './useAppStore';

// ── Testes ──

describe('useAppStore', () => {
    beforeEach(() => {
        // Reset store to initial state
        const state = useAppStore.getState();
        useAppStore.setState({
            orders: [],
            demands: [],
            offers: state.offers.map(o => ({ ...o, availableQuantity: o.initialQuantity, status: 'ACTIVE' as const })),
            products: state.products.map(p => ({ ...p, stock: 10 })),
            currentUser: { id: 'u1', name: 'Visitante', impactStats: { familiesHelped: 0 } },
        });
    });

    // ── Estado Inicial ──

    describe('Estado Inicial', () => {
        it('deve conter produtores seed pré-carregados', () => {
            const { producers } = useAppStore.getState();
            expect(producers.length).toBeGreaterThan(0);
            expect(producers[0].name).toBe('Dona Marly');
        });

        it('deve conter produtos seed com campos completos', () => {
            const { products } = useAppStore.getState();
            expect(products.length).toBeGreaterThan(0);

            const product = products[0];
            expect(product.name).toBeDefined();
            expect(product.price).toBeGreaterThan(0);
            expect(product.unit).toBeDefined();
            expect(product.category).toBeDefined();
            expect(product.producerId).toBeDefined();
        });

        it('deve conter ofertas seed ativas', () => {
            const { offers } = useAppStore.getState();
            expect(offers.length).toBeGreaterThan(0);
            expect(offers[0].status).toBe('ACTIVE');
        });

        it('deve conter ciclos com ao menos um OPEN', () => {
            const { cycles } = useAppStore.getState();
            const openCycle = cycles.find(c => c.status === 'OPEN');
            expect(openCycle).toBeDefined();
            expect(openCycle!.alias).toBeDefined();
        });

        it('deve iniciar sem pedidos', () => {
            const { orders } = useAppStore.getState();
            expect(orders).toEqual([]);
        });

        it('deve ter um usuário padrão (Visitante)', () => {
            const { currentUser } = useAppStore.getState();
            expect(currentUser).not.toBeNull();
            expect(currentUser!.name).toBe('Visitante');
        });
    });

    // ── Adicionar Pedido ──

    describe('addOrder', () => {
        it('deve crirar um pedido com ID gerado e status PENDING', () => {
            const { addOrder } = useAppStore.getState();

            addOrder({
                userId: 'u1',
                total: 50,
                items: [{
                    offerId: 'o1',
                    productName: 'Bolo de Aipim',
                    quantity: 2,
                    price: 15,
                    priceAtPurchase: 15,
                    producerId: 'p1',
                }],
                isSubscription: false,
            });

            const { orders } = useAppStore.getState();
            expect(orders.length).toBe(1);
            expect(orders[0].status).toBe('PENDING');
            expect(orders[0].id).toBeDefined();
            expect(orders[0].createdAt).toBeDefined();
        });

        it('deve preencher customerName a partir do currentUser', () => {
            useAppStore.setState({ currentUser: { id: 'u1', name: 'Maria', impactStats: { familiesHelped: 0 } } });
            const { addOrder } = useAppStore.getState();

            addOrder({
                userId: 'u1',
                total: 15,
                items: [{
                    offerId: 'o1',
                    productName: 'Bolo',
                    quantity: 1,
                    price: 15,
                    priceAtPurchase: 15,
                    producerId: 'p1',
                }],
                isSubscription: false,
            });

            const { orders } = useAppStore.getState();
            expect(orders[0].customerName).toBe('Maria');
        });

        it('deve atualizar estoque de offers ao criar pedido', () => {
            const { addOrder, offers } = useAppStore.getState();
            const offerBefore = offers.find(o => o.id === 'o1');
            const qtyBefore = offerBefore!.availableQuantity;

            addOrder({
                userId: 'u1',
                total: 15,
                items: [{
                    offerId: 'o1',
                    productName: 'Bolo',
                    quantity: 2,
                    price: 15,
                    priceAtPurchase: 15,
                    producerId: 'p1',
                }],
                isSubscription: false,
            });

            const updatedOffer = useAppStore.getState().offers.find(o => o.id === 'o1');
            expect(updatedOffer!.availableQuantity).toBe(qtyBefore - 2);
        });

        it('deve garantir priceAtPurchase nos items do pedido', () => {
            const { addOrder } = useAppStore.getState();

            addOrder({
                userId: 'u1',
                total: 35,
                items: [{
                    offerId: 'o2',
                    productName: 'Cioba',
                    quantity: 1,
                    price: 35,
                    priceAtPurchase: 35,
                    producerId: 'p2',
                }],
                isSubscription: false,
            });

            const { orders } = useAppStore.getState();
            expect(orders[0].items[0].priceAtPurchase).toBe(35);
        });
    });

    // ── Adicionar Oferta ──

    describe('addOffer', () => {
        it('deve criar uma oferta com ID gerado e status ACTIVE', () => {
            const { addOffer } = useAppStore.getState();

            addOffer({
                producerId: 'p1',
                productName: 'Banana',
                description: 'Madura',
                price: 5,
                unit: 'kg',
                initialQuantity: 10,
                availableQuantity: 10,
                type: 'FRESH',
            });

            const { offers } = useAppStore.getState();
            const newOffer = offers.find(o => o.productName === 'Banana');
            expect(newOffer).toBeDefined();
            expect(newOffer!.status).toBe('ACTIVE');
            expect(newOffer!.id).toBeDefined();
        });

        it('deve inserir a nova oferta no início da lista', () => {
            const { addOffer } = useAppStore.getState();

            addOffer({
                producerId: 'p3',
                productName: 'Maracujá',
                description: 'Fresco',
                price: 8,
                unit: 'un',
                initialQuantity: 20,
                availableQuantity: 20,
                type: 'PROMO',
            });

            const { offers } = useAppStore.getState();
            expect(offers[0].productName).toBe('Maracujá');
        });
    });

    // ── Adicionar Demanda ──

    describe('addDemand', () => {
        it('deve registrar uma demanda com status OPEN', () => {
            const { addDemand } = useAppStore.getState();

            addDemand('Queijo coalho');

            const { demands } = useAppStore.getState();
            expect(demands.length).toBe(1);
            expect(demands[0].productTerm).toBe('Queijo coalho');
            expect(demands[0].status).toBe('OPEN');
        });
    });

    // ── Atualizar Status do Pedido ──

    describe('updateOrderStatus', () => {
        it('deve atualizar o status de um pedido existente', () => {
            const { addOrder } = useAppStore.getState();

            addOrder({
                userId: 'u1',
                total: 15,
                items: [{
                    offerId: 'o1',
                    productName: 'Bolo',
                    quantity: 1,
                    price: 15,
                    priceAtPurchase: 15,
                    producerId: 'p1',
                }],
                isSubscription: false,
            });

            const orderId = useAppStore.getState().orders[0].id;
            useAppStore.getState().updateOrderStatus(orderId, 'CONFIRMED');

            const updated = useAppStore.getState().orders.find(o => o.id === orderId);
            expect(updated!.status).toBe('CONFIRMED');
        });

        it('deve permitir transição para DELIVERED', () => {
            const { addOrder } = useAppStore.getState();

            addOrder({
                userId: 'u1',
                total: 5,
                items: [{
                    offerId: 'o3',
                    productName: 'Rúcula',
                    quantity: 1,
                    price: 3.5,
                    priceAtPurchase: 3.5,
                    producerId: 'p3',
                }],
                isSubscription: false,
            });

            const orderId = useAppStore.getState().orders[0].id;
            useAppStore.getState().updateOrderStatus(orderId, 'DELIVERED');

            const updated = useAppStore.getState().orders.find(o => o.id === orderId);
            expect(updated!.status).toBe('DELIVERED');
        });
    });

    // ── Registrar Usuário ──

    describe('registerUser', () => {
        it('deve atualizar o nome do usuário corrente', () => {
            const { registerUser } = useAppStore.getState();

            registerUser('Carlos');

            const { currentUser } = useAppStore.getState();
            expect(currentUser!.name).toBe('Carlos');
        });
    });

    // ── Atualizar Estoque de Oferta ──

    describe('updateOfferStock', () => {
        it('deve decrementar a quantidade disponível da oferta', () => {
            const before = useAppStore.getState().offers.find(o => o.id === 'o2');
            const qtyBefore = before!.availableQuantity;

            useAppStore.getState().updateOfferStock('o2', 3);

            const after = useAppStore.getState().offers.find(o => o.id === 'o2');
            expect(after!.availableQuantity).toBe(qtyBefore - 3);
        });
    });
});
