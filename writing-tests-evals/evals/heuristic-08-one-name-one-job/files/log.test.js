import { describe, it, expect } from 'vitest';
import { parseLine } from './log.js';

function line(level, message) {
    return `${level}: ${message}`;
}

describe('log', () => {
    it('reads the level and the message', () => {
        expect(parseLine(line('warn', 'disk full'))).toEqual({ level: 'warn', message: 'disk full' });
    });
});
