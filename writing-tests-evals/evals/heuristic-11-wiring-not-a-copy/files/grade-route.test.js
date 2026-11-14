import { describe, it, expect } from 'vitest';
import { handleGrade } from './grade-route.js';

describe('GET /grades/:student', () => {
    it('sends an A for ana', () => {
        expect(handleGrade({ params: { student: 'ana' } }).body.grade).toBe('A');
    });

    it('sends a B for bo', () => {
        expect(handleGrade({ params: { student: 'bo' } }).body.grade).toBe('B');
    });

    it('sends a C for cy', () => {
        expect(handleGrade({ params: { student: 'cy' } }).body.grade).toBe('C');
    });

    it('sends an F for di', () => {
        expect(handleGrade({ params: { student: 'di' } }).body.grade).toBe('F');
    });

    it('returns 404 for an unknown student', () => {
        expect(handleGrade({ params: { student: 'zed' } }).status).toBe(404);
    });
});
