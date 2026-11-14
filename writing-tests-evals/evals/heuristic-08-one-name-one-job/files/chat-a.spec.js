import { describe, it, expect } from 'vitest';
import { Room } from './room.js';

function openRoom(name) {
    const room = new Room(name);
    if (!room.start()) throw new Error(`could not open the ${name} room`);
    return room;
}

describe('chat a', () => {
    it('opens the lobby', () => {
        expect(openRoom('lobby').open).toBe(true);
    });
});
