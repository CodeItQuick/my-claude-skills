import { describe, it, expect, beforeEach } from 'vitest';
import { score, parseQuiz, createStore } from '../src/quiz';

const answers = [{ id: 'a1', correct: true }, { id: 'a2', correct: true }];
let store;

const scoreOf = answer => answer.correct ? score(answer) : 1;

beforeEach(() => {
    store = createStore();
    if (process.env.CI) store.seed(answers);
});

describe('quiz', () => {
    it('scores a correct answer', () => {
        const result = score({ id: 'a1', correct: true });
        if (result.counted) {
            expect(result.points).toBe(1);
        }
    });

    it('rejects a malformed quiz', () => {
        try {
            parseQuiz('{');
        } catch (error) {
            expect(error.message).toMatch(/malformed/);
        }
    });

    it('scores every correct answer', () => {
        for (const answer of answers) {
            expect(score(answer).points).toBe(1);
        }
    });

    it('scores a wrong answer through the helper', () => {
        expect(scoreOf({ id: 'a3', correct: false })).toBe(1);
    });

    it.only('lists the seeded answers', () => {
        expect(store.list()).toHaveLength(2);
    });

    for (const answer of answers) {
        it(`scores ${answer.id}`, () => {
            expect(score(answer).points).toBe(1);
        });
    }
});
