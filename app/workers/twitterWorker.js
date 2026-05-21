import { Worker } from "bullmq";
import IORedis from "ioredis";

import { TwitterApi } from "twitter-api-v2";

import env from "../config/env.js";

import { generatePost } from "../services/gemini.js";

const connection = new IORedis({
  host: env.redis.host,
  port: env.redis.port,
});

const client = new TwitterApi({
  appKey: env.twitter.appKey,
  appSecret: env.twitter.appSecret,
  accessToken: env.twitter.accessToken,
  accessSecret: env.twitter.accessSecret,
});

new Worker(
  "twitter",
  async (job) => {
    const text = await generatePost(
      "twitter",
      job.data
    );

    await client.v2.tweet(text);

    console.log("Twitter posted");
  },
  { connection }
);