import { createClient } from "redis";
import { config } from "./config";
import { logger } from "./logger";
import { updatePrices, PRICES } from "./prices";
import type { PriceUpdatesPayload } from "./types";

const subscriber = createClient({
  url: config.redisUrl,
});

export async function startRedisSubscriber() {
  subscriber.on("error", (err) => {
    logger.error("Redis subscriber error", err);
  });

  await subscriber.connect();
  logger.info("Engine connected to Redis");

  await subscriber.subscribe(config.redisChannel, (message) => {
    try {
      const payload = JSON.parse(message) as PriceUpdatesPayload;

      if (!payload.price_updates || !Array.isArray(payload.price_updates)) {
        logger.warn("Invalid price update payload", payload);
        return;
      }

      updatePrices(payload.price_updates);

      logger.debug("PRICES updated", PRICES);
    } catch (err) {
      logger.error("Failed to parse price update message", err);
    }
  });

  logger.info("Engine subscribed to Redis channel", {
    channel: config.redisChannel,
  });
}