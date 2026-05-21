import { Worker } from "bullmq";
import IORedis from "ioredis";
import { Telegraf } from "telegraf";

import env from "../config/env.js";

import { generatePost } from "../services/gemini.js";

const connection = new IORedis({
  host: env.redis.host,
  port: env.redis.port,

  maxRetriesPerRequest: null,
});

const bot = new Telegraf(
  env.telegram.token
);

new Worker(
  "telegram",
  async (job) => {
    const text = await generatePost(
      "telegram",
      job.data
    );

    await bot.telegram.sendMessage(
      env.telegram.chatId,
      text
    );

    console.log("Telegram posted");
  },
  { connection }
);