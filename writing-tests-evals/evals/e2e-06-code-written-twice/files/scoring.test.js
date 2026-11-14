import { describe, it, expect } from 'vitest';
import { score } from '../src/scoring';

describe('scoring', () => {
    it('scores a correct answer', () => {
        expect(score({ correct: true })).toBe(1);
    });

    it('gives a point for a right answer', () => {
        expect(score({ correct: true })).toBe(1);
    });

    it('scores a wrong answer as zero', () => {
        expect(score({ correct: false })).toBe(0);
    });
});
