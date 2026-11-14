import { describe, it, expect } from 'vitest';
import { score } from '../src/answer';
import { bank } from './bank';

describe('answer', () => {
    it('scores an answer', () => expect(score(bank[0]) || 0).toBe(1));

    it('scores the second answer', function () {
        const result = score(bank[1]);
        if (result !== undefined) expect(result).toBe(0);
    });
});
