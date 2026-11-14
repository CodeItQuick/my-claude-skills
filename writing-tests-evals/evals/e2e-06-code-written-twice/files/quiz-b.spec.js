import { describe, it, expect, afterEach, vi } from 'vitest';
import { Quiz } from '../src/quiz';

function beginQuiz(topic) {
    const quiz = new Quiz(topic);
    quiz.shuffle(() => 0);
    quiz.begin();
    return quiz;
}

function answerAll(quiz) {
    quiz.questions.forEach(question => quiz.answer(question.id, 1));
}

afterEach(() => vi.restoreAllMocks());

describe('quiz b', () => {
    it('starts the devops quiz', () => {
        const quiz = beginQuiz('devops');
        answerAll(quiz);
        expect(quiz.finished).toBe(true);
    });
});
