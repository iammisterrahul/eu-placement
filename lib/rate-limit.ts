import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Create a rate limiter only if Upstash credentials are configured
let ratelimit: Ratelimit | null = null;

if (
  process.env.UPSTASH_REDIS_REST_URL &&
  process.env.UPSTASH_REDIS_REST_TOKEN
) {
  ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(5, "60 s"), // 5 requests per 60 seconds
    analytics: true,
  });
}

export async function checkRateLimit(identifier: string): Promise<{
  success: boolean;
  remaining: number;
}> {
  if (!ratelimit) {
    // Rate limiting not configured, allow all requests
    return { success: true, remaining: 999 };
  }

  const result = await ratelimit.limit(identifier);
  return { success: result.success, remaining: result.remaining };
}
