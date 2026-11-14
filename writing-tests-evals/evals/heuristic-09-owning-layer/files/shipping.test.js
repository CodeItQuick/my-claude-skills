import { describe, it, expect } from 'vitest';
import { shippingFor } from './shipping.js';

describe('shippingFor', () => {
    it('charges 5 for 1 kg', () => {
        expect(shippingFor(1)).toBe(5);
    });
});
