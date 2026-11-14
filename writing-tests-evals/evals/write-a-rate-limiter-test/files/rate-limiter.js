export class RateLimiter {
    #hits = new Map();

    constructor({ limit = Number(process.env.RATE_LIMIT) || 5, windowMs = 60_000 } = {}) {
        this.limit = limit;
        this.windowMs = windowMs;
    }

    allow(key) {
        const now = Date.now();
        const entry = this.#hits.get(key);
        if (!entry || now - entry.start >= this.windowMs) {
            this.#hits.set(key, { start: now, count: 1 });
            return true;
        }
        if (entry.count >= this.limit) return false;
        entry.count += 1;
        return true;
    }
}

export function retryDelay(baseMs) {
    return baseMs + Math.floor(Math.random() * 100);
}

export async function fetchQuota(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`quota request failed: ${response.status}`);
    const body = await response.json();
    return body.remaining;
}
