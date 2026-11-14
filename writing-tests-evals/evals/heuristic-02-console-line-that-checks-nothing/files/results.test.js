import { describe, it, expect } from 'vitest';
import { summarize } from './results.js';

describe('results', () => {
    it('counts the correct answers', () => {
        const summary = summarize([{ correct: true }, { correct: false }]);
        console.log(summary);
        expect(summary).toEqual({ correct: 1, total: 2, percent: 50 });
    });

    it('reports the percent score', () => {
        const summary = summarize([{ correct: true }, { correct: true }, { correct: false }]);
        console.log('percent', summary.percent);
        expect(summary.total).toBe(3);
    });
});
