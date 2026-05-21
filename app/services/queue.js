import { Queue } from "bullmq";
import IORedis from "ioredis";
import env from "../config/env.js";

const connection = new IORedis({
  host: env.redis.host,
  port: env.redis.port,

  maxRetriesPerRequest: null,
});

export const telegramQueue = new Queue(
  "telegram",
  { connection }
);

export const twitterQueue = new Queue(
  "twitter",
  { connection }
);

export const redditQueue = new Queue(
  "reddit",
  { connection }
);

export { connection };