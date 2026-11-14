import { describe, it, expect, vi, afterEach } from 'vitest';
import { isFresh, pickQuestion, databaseUrl, loadScore, expiresAt } from '../src/scores';

describe('scores', () => {
    afterEach(() => vi.useRealTimers());

    it('keeps a fresh session', () => {
        const session = { createdAt: Date.now() - 1_000 };
        expect(isFresh(session)).toBe(true);
    });

    it('picks a question from the bank', () => {
        const index = Math.floor(Math.random() * 3);
        expect(pickQuestion(index).id).toBe(`q${index}`);
    });

    it('connects to the test database', () => {
        expect(databaseUrl()).toBe(process.env.DATABASE_URL);
    });

    it('loads the score', async () => {
        const response = await fetch('https://scores.example.com/api/abc');
        expect((await response.json()).score).toBe(3);
    });

    it('expires a session after eight hours', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
        expect(expiresAt({ createdAt: Date.now() })).toBe(1767254400000);
    });
});
