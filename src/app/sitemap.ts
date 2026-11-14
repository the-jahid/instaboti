import type { MetadataRoute } from "next";
import { postPath, posts } from "@/lib/blog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // ISO dates sort as text, so the last one is the most recent update.
  const latest = posts.map((p) => p.updated).sort().at(-1);
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/blog`, lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((post) => ({
      url: `${site.url}${postPath(post)}`,
      lastModified: post.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
