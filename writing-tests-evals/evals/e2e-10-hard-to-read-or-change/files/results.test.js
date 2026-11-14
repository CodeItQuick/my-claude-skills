import { describe, it, expect, vi } from 'vitest';
import { Results } from '../src/results';
import { rank } from '../src/ranking';

vi.mock('../src/ranking', () => ({ rank: vi.fn(() => 1) }));

describe('results', () => {
    it('summarises a finished quiz', () => {
        const results = new Results();
        results.add({ id: 'q1', correct: true, seconds: 12 });
        results.add({ id: 'q2', correct: false, seconds: 30 });
        results.add({ id: 'q3', correct: true, seconds: 8 });
        results.add({ id: 'q4', correct: true, seconds: 15 });
        results.add({ id: 'q5', correct: false, seconds: 40 });

        const summary = results.summary();
        expect(summary.correct).toBe(3);
        expect(summary.wrong).toBe(2);
        expect(summary.accuracy).toBe(0.6);

        const export_ = results.toCsv();
        const lines = export_.split('\n');
        expect(lines[0]).toBe('id,correct,seconds');
        expect(lines).toHaveLength(6);
        expect(lines[1]).toBe('q1,true,12');
        expect(lines[5]).toBe('q5,false,40');
        expect(lines[2]).toBe('q2,false,30');
        expect(lines[3]).toBe('q3,true,8');
        expect(lines[4]).toBe('q4,true,15');
        expect(rank).toHaveBeenCalledTimes(1);
    });

    it('totals the seconds', () => {
        const results = new Results();
        let total = 0;
        results.add({ id: 'q1', correct: true, seconds: 12 });
        total = results.seconds();
        results.add({ id: 'q2', correct: true, seconds: 8 });
        total = results.seconds();
        expect(total).toBe(20);
    });
});
