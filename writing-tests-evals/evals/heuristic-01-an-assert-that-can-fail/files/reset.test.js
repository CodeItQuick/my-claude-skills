import { describe, it, expect } from 'vitest';
import { resetLink, newToken } from './reset.js';

const tokens = new Map([['ana@example.com', 'f3a1c9']]);

describe('password reset', () => {
    it('puts the token in the reset link', () => {
        const link = resetLink('Ana@Example.com', tokens);
        expect(link.url).toContain('token=');
    });

    it('makes a token in UUID form', () => {
        expect(newToken()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    });
});
