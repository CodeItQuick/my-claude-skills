import { describe, it, expect } from 'vitest';
import { Room } from './room.js';

const openRoom = (name) => {
    const room = new Room(name);
    room.start();
    return room;
};

describe('chat b', () => {
    it('starts with no messages', () => {
        expect(openRoom('music').messages).toEqual([]);
    });
});
