import { describe, it, expect } from 'vitest';
import { assert } from 'chai';
import { SessionStore, MAX_TAGS, draftTags, totalFor, Cache } from '../src/session';

describe('session store', () => {
    it('stores a session', () => {
        const store = new SessionStore();
        store.create('abc');
    });

    it('beats the last score', () => {
        const last = 3;
        const score = new SessionStore().create('abc').score;
        expect(score > last).toBe(true);
    });

    it('disables every answer button after an answer', () => {
        const buttons = new SessionStore().create('abc').answer(1).buttons;
        expect(buttons.every(button => button.disabled)).toBe(true);
    });

    it('creates a guest session', () => {
        const session = new SessionStore().create('abc', 'guest');
        expect(session.role).toBeTruthy();
    });

    it('caps the drafted tags', () => {
        expect(draftTags(['a', 'b', 'c', 'd', 'e', 'f', 'g'])).toHaveLength(MAX_TAGS);
    });

    it('totals a discounted order with tax', () => {
        const amount = 100;
        const discount = 0.1;
        expect(totalFor(amount, discount)).toBe(amount * (1 - discount) * 1.08);
    });

    it('reads a saved session back', () => {
        const store = new SessionStore();
        store.create('abc');
        assert.isOk(store.get('abc'));
    });

    it('remembers a cached key', () => {
        const cache = new Cache();
        cache.set('abc', 1);
        expect(cache.has('abc')).toBe(true);
    });

    it('drops expired sessions', () => {
        const store = new SessionStore();
        store.create('old', 'guest', { expiresAt: 0 });
        store.create('new');
        store.purgeExpired();
        expect(store.list().filter(session => session.expired)).toEqual([]);
        expect(store.list().map(session => session.id)).toEqual(['new']);
    });
});
