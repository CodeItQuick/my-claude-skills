import { describe, it, expect } from 'vitest';
import { gradeFor } from './grade.js';

describe('gradeFor', () => {
    it('gives an A at 90', () => {
        expect(gradeFor(90)).toBe('A');
    });

    it('gives a B at 80', () => {
        expect(gradeFor(80)).toBe('B');
    });

    it('gives a C at 70', () => {
        expect(gradeFor(70)).toBe('C');
    });

    it('gives an F at 69', () => {
        expect(gradeFor(69)).toBe('F');
    });
});
