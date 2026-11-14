import { describe, it, expect } from 'vitest';
import { handleQuote } from './quote-route.js';

describe('POST /quotes', () => {
    it('rejects a quote with no weight', () => {
        const response = handleQuote({ body: {} });
        expect(response.status).toBe(400);
    });
});
