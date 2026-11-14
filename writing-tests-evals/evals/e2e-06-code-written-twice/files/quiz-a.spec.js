import { describe, it, expect, afterEach, vi } from 'vitest';
import { Quiz } from '../src/quiz';

function startQuiz(topic) {
    const quiz = new Quiz(topic);
    quiz.shuffle(() => 0);
    quiz.begin();
    return quiz;
}

function answerAll(quiz) {
    quiz.questions.forEach(question => quiz.answer(question.id, 0));
}

afterEach(() => vi.restoreAllMocks());

describe('quiz a', () => {
    it('starts the agile quiz', () => {
        const quiz = startQuiz('agile');
        answerAll(quiz);
        expect(quiz.finished).toBe(true);
    });
});
