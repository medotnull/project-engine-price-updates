export const config = {
  redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",
  redisChannel: process.env.REDIS_CHANNEL ?? "prices.backpack",
} as const;