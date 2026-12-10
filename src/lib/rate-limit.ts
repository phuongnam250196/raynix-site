interface RateEntry {
  timestamps: number[];
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const store = new Map<string, RateEntry>();

function pruneStale(now: number): void {
  if (store.size < 200) return;
  for (const [key, entry] of store.entries()) {
    const active = entry.timestamps.filter((t) => now - t < WINDOW_MS);
    if (active.length === 0) {
      store.delete(key);
    } else {
      entry.timestamps = active;
    }
  }
}

export function checkRateLimit(identifier: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  pruneStale(now);

  const entry = store.get(identifier) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => now - t < WINDOW_MS);

  if (entry.timestamps.length >= MAX_REQUESTS) {
    const oldest = entry.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((WINDOW_MS - (now - oldest)) / 1000)
    );
    return { allowed: false, retryAfterSeconds };
  }

  entry.timestamps.push(now);
  store.set(identifier, entry);
  return { allowed: true, retryAfterSeconds: 0 };
}
