/**
 * A small in-memory rate limiter: at most `limit` requests per key in a sliding `windowMs`.
 *
 * It lives in the server process, so it is reset on restart and, on serverless hosting, each running instance keeps
 * its own count. That is enough to stop a single client hammering the contact form; a shared store (for example
 * Upstash Redis) would make it exact across instances.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>()

  return function check(key: string, now = Date.now()) {
    const recent = (hits.get(key) ?? []).filter(time => now - time < windowMs)

    if (recent.length >= limit) {
      hits.set(key, recent)
      return { allowed: false, retryAfterSeconds: Math.ceil((windowMs - (now - recent[0])) / 1000) }
    }

    recent.push(now)
    hits.set(key, recent)

    // Keep the map from growing without bound on a long-running server
    if (hits.size > 5000) {
      for (const [entryKey, times] of hits) if (times.every(time => now - time >= windowMs)) hits.delete(entryKey)
    }

    return { allowed: true, retryAfterSeconds: 0 }
  }
}
