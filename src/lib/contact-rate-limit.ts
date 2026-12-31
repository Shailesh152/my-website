import { createHmac, randomBytes } from "node:crypto";

const WINDOW_SECONDS = 15 * 60;
const MAX_REQUESTS = 5;
const localHashSecret = randomBytes(32);
const localAttempts = new Map<string, { count: number; expiresAt: number }>();

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

function checkLocalLimit(clientIp: string): RateLimitResult {
  const now = Date.now();
  const key = createHmac("sha256", localHashSecret).update(clientIp).digest("hex");
  for (const [storedKey, value] of localAttempts) {
    if (value.expiresAt <= now) localAttempts.delete(storedKey);
  }

  const current = localAttempts.get(key);
  if (!current || current.expiresAt <= now) {
    localAttempts.set(key, { count: 1, expiresAt: now + WINDOW_SECONDS * 1000 });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.expiresAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export async function checkContactRateLimit(clientIp: string): Promise<RateLimitResult> {
  if ((process.env.SITE_MODE ?? "demo") === "demo") {
    return checkLocalLimit(clientIp);
  }

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const hashSecret = process.env.RATE_LIMIT_HASH_SECRET;
  if (!redisUrl || !redisToken || !hashSecret) {
    throw new Error("Production contact rate-limit configuration is incomplete.");
  }

  const hashedIp = createHmac("sha256", hashSecret).update(clientIp).digest("hex");
  const key = `shaniq:contact:${hashedIp}`;
  const endpoint = `${redisUrl.replace(/\/+$/, "")}/pipeline`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${redisToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      ["INCR", key],
      ["EXPIRE", key, WINDOW_SECONDS, "NX"],
    ]),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Production contact rate-limit service returned an error.");
  }

  const result: unknown = await response.json();
  if (!Array.isArray(result) || typeof result[0]?.result !== "number") {
    throw new Error("Production contact rate-limit service returned an invalid response.");
  }

  return {
    allowed: result[0].result <= MAX_REQUESTS,
    retryAfterSeconds: result[0].result <= MAX_REQUESTS ? 0 : WINDOW_SECONDS,
  };
}
