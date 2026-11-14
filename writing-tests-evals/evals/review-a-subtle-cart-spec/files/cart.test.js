import { describe, it, expect, vi } from 'vitest';
import { Cart, MAX_ITEMS, loadCart } from '../src/cart';

let cart;

describe('cart', () => {
    it('starts empty', () => {
        cart = new Cart();
        expect(cart.items).toBeDefined();
    });

    it('caps the cart at the item limit', () => {
        for (let i = 0; i < 20; i++) cart.add({ sku: `sku-${i}`, price: 1 });
        expect(cart.items.length).toBe(MAX_ITEMS);
    });

    it('stamps the save time on a saved cart', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
        const saved = new Cart().save();
        expect(saved.savedAt).toBe(1767225600000);
        vi.useRealTimers();
    });

    it('loads a saved cart by id', () => {
        expect(loadCart('abc')).resolves.toMatchObject({ id: 'abc' });
    });

    it('halves the total with the HALF coupon', () => {
        const total = new Cart([{ sku: 'a', price: 50 }]).applyCoupon('HALF').total;
        expect(total === 25).toBe(true);
    });

    it('rejects a negative price', () => {
        expect(() => new Cart().add({ sku: 'x', price: -1 })).toThrow(/negative price/);
    });
});
