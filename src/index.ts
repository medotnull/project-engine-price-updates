import dotenv from "dotenv";
dotenv.config();

import { startRedisSubscriber } from "./redisSubscriber";
import { logger } from "./logger";
import { PRICES } from "./prices";

async function main() {
  await startRedisSubscriber();

  setInterval(() => {
    logger.info("Current PRICES snapshot", PRICES);
  }, 5000);
}

main().catch((err) => {
  logger.error("Engine startup failed", err);
  process.exit(1);
});