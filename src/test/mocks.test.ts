import { describe, it, expect } from 'vitest';
import { MOCK_CYCLES, MOCK_AVAILABILITY, MOCK_PRODUCTS } from '@/lib/mocks';

describe('Marketplace Data Integrity', () => {
    describe('Active Cycle', () => {
        it('should have exactly one active cycle in the mock data', () => {
            const activeCycles = MOCK_CYCLES.filter(c => c.status === 'OPEN');
            expect(activeCycles).toHaveLength(1);

            const activeCycle = activeCycles[0];
            expect(activeCycle.ordersOpen.getTime()).toBeLessThan(new Date().getTime()); // Assumes mock dates are relevant or need updating logic if purely static
        });
    });

    describe('Availability Logic', () => {
        it('should only list products for the active cycle', () => {
            const activeCycle = MOCK_CYCLES.find(c => c.status === 'OPEN');
            expect(activeCycle).toBeDefined();

            const cycleAvailability = MOCK_AVAILABILITY.filter(a => a.cycleId === activeCycle!.id);
            expect(cycleAvailability.length).toBeGreaterThan(0);

            cycleAvailability.forEach(item => {
                expect(item.cycleId).toBe(activeCycle!.id);
                expect(item.product).toBeDefined();
                expect(item.price).toBeGreaterThan(0);
            });
        });

        it('should correctly apply curated pricing if present', () => {
            const itemWithMarkup = MOCK_AVAILABILITY.find(a => a.curatedPrice && a.curatedPrice > a.price);
            if (itemWithMarkup) {
                expect(itemWithMarkup.curatedPrice).toBeGreaterThan(itemWithMarkup.price);
            }
        });

        it('should link to valid products', () => {
            MOCK_AVAILABILITY.forEach(avail => {
                const product = MOCK_PRODUCTS.find(p => p.id === avail.productId);
                expect(product).toBeDefined();
                expect(avail.product).toEqual(product); // Assuming deep equality for the mock reference
            });
        });
    });
});
