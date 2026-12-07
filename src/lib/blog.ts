// The blog's content model. Every post is plain data, so the page, the
// structured data (JSON-LD), the sitemap and /llms.txt are all built from the
// same words and can never drift apart.
//
// Text fields accept three inline marks: **bold**, `code` and [label](url).
// Internal links start with "/". See `parseInline` below.

import { commentToDm } from "@/content/blog/instagram-comment-to-dm-automation";
import { autoReplyExamples } from "@/content/blog/instagram-auto-reply-message-examples";
import { dmAutomation } from "@/content/blog/instagram-dm-automation";
import { howToMakeChatbot } from "@/content/blog/how-to-make-instagram-chatbot";
import { isManychatFree } from "@/content/blog/is-manychat-free";
import { onlineStores } from "@/content/blog/instagram-chatbot-for-online-stores";
import { restaurants } from "@/content/blog/instagram-chatbot-for-restaurants";
import { salons } from "@/content/blog/instagram-chatbot-for-salons";
import { realEstate } from "@/content/blog/instagram-chatbot-for-real-estate";
import { coaches } from "@/content/blog/instagram-dm-automation-for-coaches";
import { medSpas } from "@/content/blog/instagram-chatbot-for-med-spas";
import { dentists } from "@/content/blog/instagram-chatbot-for-dentists";
import { carDealerships } from "@/content/blog/instagram-chatbot-for-car-dealerships";
import { contractors } from "@/content/blog/instagram-chatbot-for-contractors";
import { gyms } from "@/content/blog/instagram-chatbot-for-gyms";
import { manychatAlternatives } from "@/content/blog/manychat-alternatives-for-instagram";
import { isInstagramAutomationSafe } from "@/content/blog/is-instagram-automation-safe";
import { instagramDmLimit } from "@/content/blog/instagram-dm-limit";
import { whatIsInstagramAutomation } from "@/content/blog/what-is-instagram-automation";
import { storyReplyAutomation } from "@/content/blog/instagram-story-reply-automation";
import { connectChatgptToInstagram } from "@/content/blog/connect-chatgpt-to-instagram";
import { instagramMessagingApi } from "@/content/blog/instagram-messaging-api";
import { dmSalesScripts } from "@/content/blog/instagram-dm-sales-script-examples";
import { instagramLeadGeneration } from "@/content/blog/instagram-lead-generation";
import { instagramAiAgent } from "@/content/blog/instagram-ai-agent";

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "steps"; items: { title: string; body: string }[] }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "examples"; items: { label: string; text: string }[] }
  | { type: "note"; title?: string; text: string }
  | { type: "cta"; title: string; text: string };

export type Section = {
  id: string;
  heading: string;
  blocks: Block[];
};

export type Post = {
  slug: string;
  /** The H1. */
  title: string;
  /** The <title>; keep it under about 60 characters. */
  metaTitle: string;
  description: string;
  tag: "Guide" | "Explainer" | "Comparison" | "Templates" | "Industry";
  /** ISO dates. `updated` is the day the facts were last checked. */
  published: string;
  updated: string;
  keywords: string[];
  /** A direct answer to the search, shown first. Assistants quote this part. */
  answer: string;
  takeaways: string[];
  /** Set to publish the first `steps` block as HowTo structured data. */
  howToName?: string;
  sections: Section[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  /** Slugs of the two posts shown under "Keep reading". */
  related: string[];
};

// Newest first. The blog index, the home page, the sitemap and /llms.txt all
// read this list.
export const posts: Post[] = [
  manychatAlternatives,
  isInstagramAutomationSafe,
  instagramDmLimit,
  whatIsInstagramAutomation,
  storyReplyAutomation,
  connectChatgptToInstagram,
  instagramMessagingApi,
  dmSalesScripts,
  instagramLeadGeneration,
  instagramAiAgent,
  medSpas,
  dentists,
  carDealerships,
  contractors,
  gyms,
  onlineStores,
  restaurants,
  salons,
  realEstate,
  coaches,
  howToMakeChatbot,
  dmAutomation,
  isManychatFree,
  autoReplyExamples,
  commentToDm,
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function postPath(post: Pick<Post, "slug">) {
  return `/blog/${post.slug}`;
}

export type Inline =
  | { kind: "text" | "bold" | "code"; text: string }
  | { kind: "link"; text: string; href: string };

const inlinePattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`/g;

export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  let last = 0;
  for (const m of text.matchAll(inlinePattern)) {
    if (m.index > last) out.push({ kind: "text", text: text.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ kind: "bold", text: m[1] });
    else if (m[4] !== undefined) out.push({ kind: "code", text: m[4] });
    else out.push({ kind: "link", text: m[2], href: m[3] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ kind: "text", text: text.slice(last) });
  return out;
}

/** The text with its inline marks removed, for structured data and counts. */
export function plain(text: string) {
  return parseInline(text)
    .map((t) => t.text)
    .join("");
}

function blockText(block: Block): string[] {
  switch (block.type) {
    case "p":
    case "h3":
      return [block.text];
    case "ul":
    case "ol":
      return block.items;
    case "steps":
      return block.items.flatMap((s) => [s.title, s.body]);
    case "table":
      return [...block.head, ...block.rows.flat()];
    case "examples":
      return block.items.flatMap((e) => [e.label, e.text]);
    case "note":
      return [block.title ?? "", block.text];
    case "cta":
      return [block.title, block.text];
  }
}

export function wordCount(post: Post) {
  const parts = [
    post.title,
    post.description,
    post.answer,
    ...post.takeaways,
    ...post.sections.flatMap((s) => [s.heading, ...s.blocks.flatMap(blockText)]),
    ...post.faqs.flatMap((f) => [f.q, f.a]),
  ];
  return parts.map(plain).join(" ").split(/\s+/).filter(Boolean).length;
}

export function readMinutes(post: Post) {
  return Math.max(1, Math.round(wordCount(post) / 220));
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "2026-11-13" -> "13 November 2026", without touching the clock or a time zone. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

export function howToSteps(post: Post) {
  if (!post.howToName) return [];
  for (const section of post.sections)
    for (const block of section.blocks) if (block.type === "steps") return block.items;
  return [];
}
