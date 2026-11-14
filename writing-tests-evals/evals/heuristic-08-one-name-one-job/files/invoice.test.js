import { describe, it, expect } from 'vitest';
import { lineTotal } from './invoice.js';

function line(sku, quantity, cents) {
    return { sku, quantity, cents };
}

describe('invoice', () => {
    it('totals a line', () => {
        expect(lineTotal(line('mug', 2, 450))).toBe(900);
    });
});
