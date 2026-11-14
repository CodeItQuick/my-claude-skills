import { describe, it, expect } from 'vitest';
import { partialRefund, invoicesByAmount } from './billing.js';

describe('billing', () => {
    it('rounds a partial refund', () => {
        const price = 25;
        expect(partialRefund(price, 0.45)).toBe(Math.round(price * 0.45));
    });

    it('puts the smallest invoice last', () => {
        const sorted = invoicesByAmount([
            { id: 'a', amount: 15 },
            { id: 'b', amount: 5 },
            { id: 'c', amount: 10 },
        ]);
        expect(sorted[sorted.length - 1].id).toBe('b');
    });
});
