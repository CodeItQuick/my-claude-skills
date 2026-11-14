import { describe, it, expect, vi, afterEach } from 'vitest';
import { Profile, loadScore, logger, auditLog } from '../src/profile';
import { stubScore } from './support/stubs';

describe('profile', () => {
    afterEach(() => {
        vi.mocked(auditLog.write).mockRestore();
    });

    it('expires the session', () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
        expect(new Profile().expiresAt).toBe(1767254400000);
        vi.useRealTimers();
    });

    it('logs a failed save', () => {
        const error = vi.spyOn(logger, 'error');
        new Profile().save(null);
        expect(error).toHaveBeenCalledWith('save failed');
    });

    it('records the save in the audit log', () => {
        vi.spyOn(auditLog, 'write');
        new Profile().save({ name: 'Ada' });
        expect(auditLog.write).toHaveBeenCalledTimes(1);
    });

    it('shows the score', async () => {
        stubScore({ score: 3 });
        expect(await loadScore()).toBe(3);
    });

    it('reads the profile host', () => {
        vi.stubEnv('PROFILE_HOST', 'https://profiles.test');
        expect(new Profile().host).toBe('https://profiles.test');
    });

    it('picks an avatar', () => {
        Math.random = () => 0.5;
        expect(new Profile().avatar).toBe('owl');
    });
});
