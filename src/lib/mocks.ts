import { Cycle, Product, Availability, Producer, BasketPlan, Order } from '@/lib/types';
export { MOCK_ORDERS } from './mocks_orders';

export const MOCK_CYCLES: Cycle[] = [
  {
    id: 'c1',
    alias: 'Ciclo 05/Fev - Semana de Carnaval',
    ordersOpen: new Date('2026-02-02T08:00:00'),
    ordersClose: new Date('2026-02-04T22:00:00'),
    deliveryDate: new Date('2026-02-06T10:00:00'),
    status: 'OPEN',
  },
  {
    id: 'c2',
    alias: 'Ciclo 12/Fev',
    ordersOpen: new Date('2026-02-09T08:00:00'),
    ordersClose: new Date('2026-02-11T22:00:00'),
    deliveryDate: new Date('2026-02-13T10:00:00'),
    status: 'DRAFT',
  }
];

export const MOCK_PRODUCERS: Producer[] = [
  {
    id: 'p1',
    name: 'Sítio Vale do Sol',
    slug: 'sitio-vale-do-sol',
    city: 'Morere',
    description: 'Hortaliças orgânicas cultivadas com amor.',
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: 'p2',
    name: 'Fazenda Santa Rita',
    slug: 'fazenda-santa-rita',
    city: 'Boipeba',
    description: 'Laticínios frescos e ovos caipiras.',
    isActive: true,
    createdAt: new Date(),
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod1',
    name: 'Alface Crespa',
    category: 'Folhas',
    unit: 'UN',
    basePrice: 3.50,
    producerId: 'p1',
    image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?q=80&w=500&auto=format&fit=crop',
    description: 'Fresquinha, colhida no dia da entrega.',
  },
  {
    id: 'prod2',
    name: 'Rúcula',
    category: 'Folhas',
    unit: 'MAÇO',
    basePrice: 4.00,
    producerId: 'p1',
    image: 'https://images.unsplash.com/photo-1506484381205-f7945b68db56?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 'prod3',
    name: 'Queijo Coalho Fresco',
    category: 'Laticínios',
    unit: 'KG',
    basePrice: 38.00,
    producerId: 'p2',
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 'prod4',
    name: 'Banana da Terra',
    category: 'Frutas',
    unit: 'DUZIA',
    basePrice: 12.00,
    producerId: 'p1',
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=500&auto=format&fit=crop',
  }
];

// Disponibilidade para o Ciclo Aberto (c1)
export const MOCK_AVAILABILITY: Availability[] = [
  {
    id: 'av1',
    cycleId: 'c1',
    productId: 'prod1',
    price: 3.50,
    curatedPrice: 4.50, // Markup aplicado
    qtyAvailable: 50,
    qtyReserved: 12,
    product: MOCK_PRODUCTS[0]
  },
  {
    id: 'av2',
    cycleId: 'c1',
    productId: 'prod2',
    price: 4.00,
    curatedPrice: 5.50,
    qtyAvailable: 30,
    qtyReserved: 5,
    product: MOCK_PRODUCTS[1]
  },
  {
    id: 'av3',
    cycleId: 'c1',
    productId: 'prod3',
    price: 38.00,
    curatedPrice: 48.00,
    qtyAvailable: 10,
    qtyReserved: 2,
    product: MOCK_PRODUCTS[2]
  },
  {
    id: 'av4',
    cycleId: 'c1',
    productId: 'prod4',
    price: 12.00,
    curatedPrice: 15.00,
    qtyAvailable: 20,
    qtyReserved: 8,
    product: MOCK_PRODUCTS[3]
  }
];

export const MOCK_PLANS: BasketPlan[] = [
  {
    id: 'plan_p',
    name: 'Cesta P - Casal',
    price: 85.00,
    description: 'Ideal para 1-2 pessoas. ~5kg de itens variados.',
    rules: { items: 8 }
  },
  {
    id: 'plan_m',
    name: 'Cesta M - Família',
    price: 140.00,
    description: 'Ideal para 3-4 pessoas. ~9kg de itens variados.',
    rules: { items: 14 }
  }
];
