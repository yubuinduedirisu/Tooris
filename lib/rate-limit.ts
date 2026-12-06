const store = new Map<string, { count: number; reset: number }>();
export function checkRateLimit(key: string, limit = 20, windowMs = 60000) {
  const now = Date.now();
  const cur = store.get(key);
  if (!cur || now > cur.reset) { store.set(key, { count: 1, reset: now + windowMs }); return { allowed: true, remaining: limit - 1 }; }
  if (cur.count >= limit) return { allowed: false, remaining: 0 };
  cur.count += 1;
  return { allowed: true, remaining: limit - cur.count };
}
export function clearRateLimit() { store.clear(); }
