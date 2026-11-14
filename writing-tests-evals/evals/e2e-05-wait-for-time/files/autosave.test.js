import { describe, it, expect, vi, afterEach } from 'vitest';
import { Autosave } from '../src/autosave';

describe('autosave', () => {
    afterEach(() => vi.useRealTimers());

    it('saves after a pause', async () => {
        const autosave = new Autosave();
        autosave.edit('draft');
        await new Promise(resolve => setTimeout(resolve, 1_500));
        expect(autosave.saved).toEqual(['draft']);
    });

    it('saves once after a burst of edits', async () => {
        vi.useFakeTimers();
        const autosave = new Autosave();
        autosave.edit('a');
        autosave.edit('ab');
        await vi.advanceTimersByTimeAsync(1_000);
        expect(autosave.saved).toEqual(['ab']);
    });
});
