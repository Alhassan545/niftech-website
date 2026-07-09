// Lightweight in-memory rate limiter for Next.js API routes.
// NOTE: Serverless instances do not share memory, so this is a best-effort
// first line of defense (protects against basic scripted abuse/spam on a
// single warm instance). For guaranteed cross-instance limiting in
// production, upgrade to a shared store (e.g. Upstash Redis + @upstash/ratelimit).

import { NextResponse } from "next/server";

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

// Periodically clear stale buckets so the Map doesn't grow unbounded.
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000;
let lastCleanup = Date.now();

function cleanup() {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;
  lastCleanup = now;
  buckets.forEach((bucket, key) => {
    if (bucket.resetAt < now) buckets.delete(key);
  });
}

export interface RateLimitResult {
  success: boolean;
  remaining: number;
  resetAt: number;
}

/**
 * Checks and increments a request count for the given key within a sliding window.
 * @param key Unique identifier for the caller (e.g. `ip:route`).
 * @param limit Maximum number of requests allowed within the window.
 * @param windowMs Window duration in milliseconds.
 */
export function rateLimit(key: string, limit = 5, windowMs = 60_000): RateLimitResult {
  cleanup();
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { success: true, remaining: limit - 1, resetAt: now + windowMs };
  }

  if (existing.count >= limit) {
    return { success: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return { success: true, remaining: limit - existing.count, resetAt: existing.resetAt };
}

/** Extracts a best-effort client IP from a Next.js Request. */
export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

/**
 * Convenience guard for API routes. Returns a 429 NextResponse if the caller
 * has exceeded the limit for this route, otherwise returns null.
 *
 * Usage:
 *   const limited = rateLimitGuard(request, "contact", 5, 60_000);
 *   if (limited) return limited;
 */
export function rateLimitGuard(req: Request, routeName: string, limit = 5, windowMs = 60_000) {
  const ip = getClientIp(req);
  const { success, resetAt } = rateLimit(`${routeName}:${ip}`, limit, windowMs);
  if (!success) {
    const retryAfterSec = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(retryAfterSec) } }
    );
  }
  return null;
}
