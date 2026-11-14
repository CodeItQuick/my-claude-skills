import { vi } from 'vitest';

export const stubScore = score => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ json: async () => score }));
};
