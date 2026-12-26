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

export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

export async function checkLoginRateLimit(
  request: Request
): Promise<RateLimitResult> {
  if (!isRedisConfigured()) {
    return { configured: false, allowed: false, remaining: 0, reset: 0 };
  }

  const ip = getClientIp(request);
  const res = await getLoginLimiter().limit(ip);
  return {
    configured: true,
    allowed: res.success,
    remaining: res.remaining,
    reset: res.reset,
  };
}

export async function checkAdminMutationRateLimit(
  request: Request
): Promise<RateLimitResult> {
  if (!isRedisConfigured()) {
    return { configured: false, allowed: false, remaining: 0, reset: 0 };
  }

  const ip = getClientIp(request);
  const res = await getMutationLimiter().limit(ip);
  return {
    configured: true,
    allowed: res.success,
    remaining: res.remaining,
    reset: res.reset,
  };
}
