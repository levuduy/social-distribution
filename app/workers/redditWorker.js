import { Worker } from "bullmq";
import IORedis from "ioredis";

import snoowrap from "snoowrap";

import env from "../config/env.js";

import { generatePost } from "../services/gemini.js";

const connection = new IORedis({
  host: env.redis.host,
  port: env.redis.port,
});

const reddit = new snoowrap({
  userAgent: "cricket-bot",
  clientId: env.reddit.clientId,
  clientSecret:
    env.reddit.clientSecret,
  username: env.reddit.username,
  password: env.reddit.password,
});

new Worker(
  "reddit",
  async (job) => {
    const text = await generatePost(
      "reddit",
      job.data
    );

    await reddit
      .getSubreddit("Cricket")
      .submitSelfpost({
        title: job.data.title,
        text,
      });

    console.log("Reddit posted");
  },
  { connection }
);