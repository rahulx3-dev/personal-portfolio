import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { getEnv, isRedisConfigured } from "@/lib/env";

export interface RateLimitResult {
  configured: boolean;
  allowed: boolean;
  remaining: number;
  reset: number;
}

let cachedRedis: Redis | null = null;
let cachedLoginLimiter: Ratelimit | null = null;
let cachedMutationLimiter: Ratelimit | null = null;

function getRedisClient(): Redis {
  if (!cachedRedis) {
    cachedRedis = new Redis({
      url: getEnv("UPSTASH_REDIS_REST_URL")!,
      token: getEnv("UPSTASH_REDIS_REST_TOKEN")!,
    });
  }
  return cachedRedis;
}

function getLoginLimiter(): Ratelimit {
  if (!cachedLoginLimiter) {
    cachedLoginLimiter = new Ratelimit({
      redis: getRedisClient(),
      limiter: Ratelimit.slidingWindow(5, "15 m"),
      prefix: "rl:admin:login",
    });
  }
  return cachedLoginLimiter;
}

function getMutationLimiter(): Ratelimit {
  if (!cachedMutationLimiter) {
    cachedMutationLimiter = new Ratelimit({
      redis: getRedisClient(),
      limiter: Ratelimit.slidingWindow(60, "1 m"),
      prefix: "rl:admin:mutation",
    });
  }
  return cachedMutationLimiter;
}

export function getClientIp(source: Request | Headers): string {
  const hdrs = source instanceof Headers ? source : source.headers;

  const isVercel = process.env.VERCEL === "1";
  const isTrustedProxy = process.env.TRUST_PROXY === "true";

  if (isVercel) {
    const vercelIp = hdrs.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
    if (vercelIp) return vercelIp;
  }

  if (isVercel || isTrustedProxy) {
    const forwardedFor = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (forwardedFor) return forwardedFor;

    const realIp = hdrs.get("x-real-ip")?.trim();
    if (realIp) return realIp;
  }

  return "untrusted-proxy";
}

export async function checkLoginRateLimit(
  source: Request | Headers
): Promise<RateLimitResult> {
  if (!isRedisConfigured()) {
    return { configured: false, allowed: false, remaining: 0, reset: 0 };
  }

  try {
    const ip = getClientIp(source);
    const res = await getLoginLimiter().limit(ip);
    return {
      configured: true,
      allowed: res.success,
      remaining: res.remaining,
      reset: res.reset,
    };
  } catch {
    return { configured: false, allowed: false, remaining: 0, reset: 0 };
  }
}

export async function checkAdminMutationRateLimit(
  source: Request | Headers,
  adminEmail?: string
): Promise<RateLimitResult> {
  if (!isRedisConfigured()) {
    return { configured: false, allowed: false, remaining: 0, reset: 0 };
  }

  try {
    const ip = getClientIp(source);
    const key = adminEmail ? `${adminEmail.toLowerCase()}:${ip}` : ip;
    const res = await getMutationLimiter().limit(key);
    return {
      configured: true,
      allowed: res.success,
      remaining: res.remaining,
      reset: res.reset,
    };
  } catch {
    return { configured: false, allowed: false, remaining: 0, reset: 0 };
  }
}
