import { createHash, randomBytes } from 'node:crypto';

export type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
  remaining: number;
};

type BucketGlobal = typeof globalThis & {
  __vatsalyaRateBuckets?: Map<string, number[]>;
  __vatsalyaRateSalt?: string;
};

const MAX_TRACKED_CLIENTS = 10_000;

const buckets = (): Map<string, number[]> => {
  const scope = globalThis as BucketGlobal;
  if (!scope.__vatsalyaRateBuckets) scope.__vatsalyaRateBuckets = new Map();
  return scope.__vatsalyaRateBuckets;
};

const salt = (): string => {
  const scope = globalThis as BucketGlobal;
  if (!scope.__vatsalyaRateSalt) scope.__vatsalyaRateSalt = randomBytes(16).toString('hex');
  return scope.__vatsalyaRateSalt;
};

const positiveInt = (value: string | undefined, fallback: number): number => {
  const parsed = Number.parseInt(value ?? '', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const rateLimitConfig = (): { max: number; windowMs: number } => ({
  max: positiveInt(process.env.RATE_LIMIT_MAX, 5),
  windowMs: positiveInt(process.env.RATE_LIMIT_WINDOW_MINUTES, 15) * 60 * 1000,
});

const clientKey = (ip: string): string =>
  createHash('sha256').update(`${salt()}:${ip}`).digest('hex');

const prune = (store: Map<string, number[]>, now: number, windowMs: number): void => {
  for (const [key, timestamps] of store) {
    const fresh = timestamps.filter((stamp) => now - stamp < windowMs);
    if (fresh.length === 0) store.delete(key);
    else if (fresh.length !== timestamps.length) store.set(key, fresh);
  }
};

export const checkRateLimit = (ip: string, now: number = Date.now()): RateLimitResult => {
  const { max, windowMs } = rateLimitConfig();
  const store = buckets();

  if (store.size > MAX_TRACKED_CLIENTS) prune(store, now, windowMs);

  const key = clientKey(ip || 'unknown');
  const recent = (store.get(key) ?? []).filter((stamp) => now - stamp < windowMs);

  if (recent.length >= max) {
    store.set(key, recent);
    const oldest = recent[0] ?? now;
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
      remaining: 0,
    };
  }

  recent.push(now);
  store.set(key, recent);

  return { allowed: true, retryAfterSeconds: 0, remaining: Math.max(0, max - recent.length) };
};
