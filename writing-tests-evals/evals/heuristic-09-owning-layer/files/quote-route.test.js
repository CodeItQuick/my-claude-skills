import { describe, it, expect } from 'vitest';
import { handleQuote } from './quote-route.js';

describe('POST /quotes', () => {
    it('sends a null fee for a digital order', () => {
        const response = handleQuote({ body: { weightKg: 0 } });
        expect(response.body.fee).toBeNull();
    });
});
