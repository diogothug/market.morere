import { Order } from '@/lib/types';

export const MOCK_ORDERS: Order[] = [
    {
        id: 'ord1',
        customerName: 'Maria Silva',
        cycleId: 'c1',
        status: 'CONFIRMED',
        total: 45.00,
        createdAt: new Date('2026-02-02T10:00:00'),
        items: [
            {
                id: 'it1',
                orderId: 'ord1',
                productId: 'prod1',
                productName: 'Alface Crespa',
                unit: 'UN',
                quantity: 2,
                price: 3.50,
                producerId: 'p1'
            },
            {
                id: 'it2',
                orderId: 'ord1',
                productId: 'prod3',
                productName: 'Queijo Coalho Fresco',
                unit: 'KG',
                quantity: 1,
                price: 38.00,
                producerId: 'p2'
            }
        ]
    },
    {
        id: 'ord2',
        customerName: 'João Santos',
        cycleId: 'c1',
        status: 'PENDING',
        total: 12.00,
        createdAt: new Date('2026-02-03T14:30:00'),
        items: [
            {
                id: 'it3',
                orderId: 'ord2',
                productId: 'prod2',
                productName: 'Rúcula',
                unit: 'MAÇO',
                quantity: 3,
                price: 4.00,
                producerId: 'p1'
            }
        ]
    }
];
