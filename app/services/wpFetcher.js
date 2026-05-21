import axios from "axios";
import env from "../config/env.js";

export async function fetchPosts() {
  const { data } = await axios.get(
    `${env.wp}/wp-json/wp/v2/posts`
  );

  return data.map((post) => ({
    id: post.id,
    title: post.title.rendered,
    excerpt: post.excerpt.rendered
      .replace(/<[^>]*>/g, ""),
    url: post.link,
  }));
}