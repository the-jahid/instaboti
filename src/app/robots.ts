import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// The crawlers behind AI answers. Each is already covered by the "*" rule; they
// are named so that the choice to let assistants read and quote the site is
// explicit and survives if the "*" rule is ever tightened.
const aiCrawlers = [
  "GPTBot", // OpenAI training
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // pages ChatGPT opens for a user
  "ClaudeBot", // Anthropic training
  "Claude-SearchBot", // Claude search
  "Claude-User", // pages Claude opens for a user
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended", // Gemini
  "Applebot-Extended",
  "Bingbot", // Bing, which also feeds Copilot and ChatGPT search
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
