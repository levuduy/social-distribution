import cron from "node-cron";

import { fetchPosts } from "../services/wpFetcher.js";

import {
  telegramQueue,
  twitterQueue,
  redditQueue,
} from "../services/queue.js";

cron.schedule("*/5 * * * *", async () => {
  console.log("Checking new posts...");
  const posts = await fetchPosts();
  for (const post of posts.slice(0, 5)) {
    await telegramQueue.add("post", post);

    await twitterQueue.add("post", post, {
      delay: 1000 * 60 * 10,
    });

    await redditQueue.add("post", post, {
      delay:
        Math.floor(Math.random() * 3) *
        60 *
        60 *
        1000,
    });
  }
});