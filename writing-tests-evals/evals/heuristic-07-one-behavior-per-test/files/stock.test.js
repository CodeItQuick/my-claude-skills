import { describe, it, expect } from 'vitest';
import { createStock } from './stock.js';

describe('stock', () => {
    it('never goes below zero', () => {
        const stock = createStock(3);
        stock.remove(5);
        expect(stock.count).toBe(0);

        const shelf = createStock(4);
        shelf.remove(3);
        expect(shelf.isLow()).toBe(true);
    });

    it('restocks after running out', () => {
        const stock = createStock(3);
        stock.remove(5);
        expect(stock.count).toBe(0);
        stock.add(7);
        expect(stock.count).toBe(7);
    });
});
