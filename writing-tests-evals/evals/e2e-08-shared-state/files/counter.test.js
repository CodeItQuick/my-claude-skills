import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Tally, Board } from '../src/counter';

let tally;
let board;
const scorer = vi.fn(() => 1);

beforeEach(() => {
    board = new Board();
});

describe('counter', () => {
    it('calls the scorer once per answer', () => {
        new Tally(scorer).add({ correct: true });
        expect(scorer).toHaveBeenCalledTimes(1);
    });

    it('adds a correct answer', () => {
        tally = new Tally(scorer);
        tally.add({ correct: true });
        expect(tally.total).toBe(1);
    });

    it('adds a second answer', () => {
        tally.add({ correct: true });
        expect(tally.total).toBe(2);
    });

    it('starts the board empty', () => {
        expect(board.rows).toEqual([]);
    });
});
