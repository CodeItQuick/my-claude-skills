import { describe, it, expect, vi, afterEach } from 'vitest';
import { taxRateFor } from './tax.js';

describe('taxRateFor', () => {
    afterEach(() => vi.unstubAllEnvs());

    it('charges no tax on an exempt order', () => {
        vi.stubEnv('TAX_REGION', 'ON');
        expect(taxRateFor({ exempt: true })).toBe(0);
    });

    it('charges the Ontario rate', () => {
        vi.stubEnv('TAX_REGION', 'ON');
        expect(taxRateFor({ exempt: false })).toBe(0.13);
    });
});
