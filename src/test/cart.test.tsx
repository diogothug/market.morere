// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { CartProvider, useCart } from '@/context/CartContext';
import { MOCK_PRODUCTS } from '@/lib/mocks';
import { ReactNode } from 'react';

// Mock ToastContext
import { vi } from 'vitest';

const mockAddToast = vi.fn();

vi.mock('@/context/ToastContext', () => ({
    useToast: () => ({
        addToast: mockAddToast,
    }),
}));

// Wrapper for the provider
const wrapper = ({ children }: { children: ReactNode }) => (
    <CartProvider>{children}</CartProvider>
);

describe('CartContext', () => {
    // Clear localStorage before each test
    beforeEach(() => {
        localStorage.clear();
    });

    it('should start empty', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        expect(result.current.items).toEqual([]);
        expect(result.current.itemCount).toBe(0);
        expect(result.current.subtotal).toBe(0);
    });

    it('should add an item', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        const product = MOCK_PRODUCTS[0];

        act(() => {
            result.current.addItem(product, 'avail_1', 10.00);
        });

        expect(result.current.items).toHaveLength(1);
        expect(result.current.items[0].productName).toBe(product.name);
        expect(result.current.items[0].quantity).toBe(1);
        expect(result.current.itemCount).toBe(1);
        expect(result.current.subtotal).toBe(10.00);
    });

    it('should increment quantity if item exists', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        const product = MOCK_PRODUCTS[0];

        act(() => {
            result.current.addItem(product, 'avail_1', 10.00);
        });

        act(() => {
            result.current.addItem(product, 'avail_1', 10.00);
        });

        expect(result.current.items).toHaveLength(1);
        expect(result.current.items[0].quantity).toBe(2);
        expect(result.current.subtotal).toBe(20.00);
    });

    it('should remove an item', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        const product = MOCK_PRODUCTS[0];

        act(() => {
            result.current.addItem(product, 'avail_1', 10.00);
            result.current.removeItem('avail_1');
        });

        expect(result.current.items).toHaveLength(0);
    });

    it('should update quantity', () => {
        const { result } = renderHook(() => useCart(), { wrapper });
        const product = MOCK_PRODUCTS[0];

        act(() => {
            result.current.addItem(product, 'avail_1', 10.00);
            result.current.updateQuantity('avail_1', 2); // Add 2
        });

        expect(result.current.items[0].quantity).toBe(3);

        act(() => {
            result.current.updateQuantity('avail_1', -1); // Remove 1
        });

        expect(result.current.items[0].quantity).toBe(2);
    });
});
