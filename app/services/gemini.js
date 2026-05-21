import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";
import env from "../config/env.js";

const genAI = new GoogleGenerativeAI(env.gemini);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

export async function generatePost(
  platform,
  article
) {
  const prompt = fs.readFileSync(
    `./app/prompts/${platform}.txt`,
    "utf8"
  );

  const finalPrompt = `
${prompt}

TITLE:
${article.title}

URL:
${article.url}

EXCERPT:
${article.excerpt}
`;

  const result = await model.generateContent(
    finalPrompt
  );

  return result.response.text();
}