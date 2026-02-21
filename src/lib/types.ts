export type CycleStatus = 'DRAFT' | 'OPEN' | 'CLOSED' | 'FULFILLING' | 'COMPLETED';
export type OrderType = 'SURPRISE_SUBSCRIPTION' | 'BUILD_YOUR_OWN';

export interface Product {
    id: string;
    name: string;
    category: string;
    unit: string;
    basePrice: number;
    producerId: string;
    image?: string;
    description?: string;
}

export interface Producer {
    id: string;
    name: string;
    slug: string;
    city: string;
    description: string;
    isActive: boolean;
    createdAt: Date;
}

export interface Cycle {
    id: string;
    alias: string;
    ordersOpen: Date;
    ordersClose: Date;
    deliveryDate: Date;
    status: CycleStatus;
}

export interface Availability {
    id: string;
    productId: string;
    cycleId: string;
    price: number; // Preço base
    curatedPrice?: number; // Preço final
    qtyAvailable: number;
    qtyReserved: number;
    product?: Product; // Expandido em queries
}

export interface CartItem {
    availabilityId: string;
    originalProductId?: string; // ID do produto original (quando vem de Availability)
    productName: string;
    unit: string;
    price: number;
    quantity: number;
    image?: string;
}

export interface BasketPlan {
    id: string;
    name: string;
    price: number;
    description: string;
    rules: any; // Simplified for UI
}

export interface Subscription {
    id: string;
    planId: string;
    status: 'ACTIVE' | 'PAUSED' | 'CANCELLED';
    preferences: Record<string, boolean>;
}

export interface OrderItem {
    id: string;
    orderId: string;
    productId: string;
    productName: string;
    unit: string;
    quantity: number;
    price: number;
    producerId: string;
}

export interface Order {
    id: string;
    customerName: string;
    cycleId: string;
    status: 'PENDING' | 'CONFIRMED' | 'DELIVERED' | 'CANCELLED';
    total: number;
    createdAt: Date;
    items: OrderItem[];
}
