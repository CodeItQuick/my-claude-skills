import { describe, it, expect } from 'vitest';
import { BONUS_RATE, STARTING_POINTS, Scoreboard, bonusFor, penaltyFor } from './scoring.js';

describe('bonusFor', () => {
    it('gives a ten percent bonus', () => {
        expect(bonusFor(250)).toBe(250 * BONUS_RATE);
    });

    it('rounds a bonus that does not come out even', () => {
        const base = 10 + Math.floor(Math.random() * 41);
        expect(bonusFor(base)).toBe(Math.round(base * 0.1));
    });
});

describe('penaltyFor', () => {
    it('takes a third of the points, rounded down', () => {
        const points = 100;
        expect(penaltyFor(points)).toBe(Math.floor(points / 3));
    });
});

describe('Scoreboard', () => {
    it('adds the award to the points', () => {
        const board = new Scoreboard();
        const gain = board.award();
        expect(board.points).toBe(STARTING_POINTS + gain);
    });

    it('records every award in the history', () => {
        const board = new Scoreboard();
        board.award();
        board.award();
        expect(board.history.reduce((sum, gain) => sum + gain, 0)).toBe(board.points - STARTING_POINTS);
        expect(board.points).toBeGreaterThan(STARTING_POINTS);
    });

});
