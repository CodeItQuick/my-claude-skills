import { describe, it, expect } from 'vitest';
import { redirectFor } from './redirect.js';

const HOME = 'https://quiz.example.com/home';

describe('redirectFor', () => {
    it('sends the user to an allowed page', () => {
        expect(redirectFor(HOME).location).toBe(HOME);
    });

    it('answers with a 302', () => {
        expect(redirectFor(HOME).status).toBe(302);
    });
});
