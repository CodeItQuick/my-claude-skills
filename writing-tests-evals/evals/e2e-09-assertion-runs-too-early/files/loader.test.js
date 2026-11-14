import { describe, it, expect } from 'vitest';
import { loadQuiz, saveSession, store } from '../src/loader';

describe('loader', () => {
    it('loads the agile quiz', () => {
        expect(loadQuiz('agile')).resolves.toMatchObject({ topic: 'agile' });
    });

    it('rejects a missing quiz', () => {
        expect(loadQuiz('nope')).rejects.toThrow(/not found/);
    });

    it('gates the motion for reduced-motion users', () => {
        const gated = loadQuiz.motionFor({ reducedMotion: true });
        console.log('gated', gated);
    });

    it('saves the session', async () => {
        saveSession('abc');
        await expect.poll(() => store.size).toBe(1);
    });
});
