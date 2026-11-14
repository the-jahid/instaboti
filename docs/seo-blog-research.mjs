// Blog topic research for the Instaboti blog. Run: node docs/seo-blog-research.mjs
// -> prints the top phrases per cluster and writes docs/blog-kw.json.
// Rank-weighted autocomplete score: each suggestion earns 10 points at rank 0
// down to 1 at rank 9, summed over Google US/IN/GB, Bing and YouTube. It shows
// which phrasings people type, not search volume.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const clusters = {
  howTo: ["how to make instagram chatbot", "how to create instagram chatbot", "how to create a chatbot for instagram", "instagram chatbot builder", "instagram ai chatbot maker", "instagram chatbot maker", "make ai chatbot for instagram", "how to set up instagram chatbot", "build instagram chatbot", "create instagram bot for dm"],
  free: ["instagram chatbot free", "instagram ai chatbot free", "free instagram chatbot builder", "free instagram dm automation", "instagram auto reply free", "free instagram bot for dm", "instagram automation tool free", "is instagram chatbot free"],
  dmAutomation: ["instagram dm automation", "how to automate instagram dms", "instagram auto dm", "automate instagram messages", "instagram dm automation tool", "instagram dm automation ai", "auto dm instagram new followers", "instagram dm bot"],
  commentDm: ["instagram comment auto reply", "comment to dm instagram", "instagram comment to dm automation", "auto reply instagram comments", "how to send automatic dm when someone comments", "instagram auto dm on comment", "comment keyword dm instagram", "instagram reels comment auto dm"],
  manychat: ["manychat alternatives", "manychat alternative free", "manychat pricing", "manychat instagram", "manychat vs", "is manychat free", "manychat alternatives for instagram", "apps like manychat", "manychat competitors"],
  safety: ["is instagram automation safe", "instagram dm automation ban", "is manychat safe for instagram", "instagram bot ban", "is instagram dm automation allowed", "instagram automation rules", "instagram action blocked automation", "is it legal to use instagram bot", "instagram dm limit"],
  best: ["best instagram chatbot", "best ai chatbot for instagram", "best instagram dm automation tool", "best instagram automation tool", "instagram ai agent", "ai agent for instagram dm", "instagram ai assistant for business", "top instagram chatbots"],
  autoReply: ["instagram auto reply", "instagram auto reply message", "instagram auto reply message examples", "how to set auto reply on instagram", "instagram away message", "instagram quick replies", "instagram welcome message", "instagram saved replies", "instagram faq auto reply"],
  leads: ["instagram lead generation", "how to get leads from instagram", "instagram lead generation bot", "instagram dm sales", "instagram dm funnel", "instagram dm script", "how to sell on instagram dm", "instagram dm marketing"],
  industries: ["instagram chatbot for ecommerce", "instagram chatbot for shopify", "instagram chatbot for real estate", "instagram chatbot for restaurant", "instagram chatbot for salon", "instagram bot for business", "instagram automation for small business", "instagram chatbot for coaches"],
  metaAi: ["instagram ai chatbot", "how to create ai chatbot on instagram", "instagram ai studio", "meta ai studio instagram", "instagram business ai", "meta business ai instagram", "instagram ai dm reply", "instagram ai reply"],
  chatgpt: ["chatgpt instagram dm", "chatgpt instagram bot", "connect chatgpt to instagram", "chatgpt for instagram dms", "n8n instagram dm", "instagram dm api", "instagram messaging api", "instagram chatbot api"],
  story: ["instagram story reply automation", "instagram story mention auto reply", "auto reply to story mentions", "instagram story reply bot", "instagram live comment automation"],
  examples: ["instagram chatbot examples", "instagram chatbot use cases", "instagram chatbot script", "instagram chatbot template", "instagram dm templates for business", "what is instagram chatbot", "how do instagram chatbots work", "instagram chatbot price", "instagram chatbot cost"],
};

const sources = {
  gUS: (q) => `https://suggestqueries.google.com/complete/search?client=firefox&ie=utf-8&oe=utf-8&hl=en&gl=us&q=${encodeURIComponent(q)}`,
  gIN: (q) => `https://suggestqueries.google.com/complete/search?client=firefox&ie=utf-8&oe=utf-8&hl=en&gl=in&q=${encodeURIComponent(q)}`,
  gGB: (q) => `https://suggestqueries.google.com/complete/search?client=firefox&ie=utf-8&oe=utf-8&hl=en&gl=gb&q=${encodeURIComponent(q)}`,
  bing: (q) => `https://api.bing.com/osjson.aspx?query=${encodeURIComponent(q)}`,
  yt: (q) => `https://suggestqueries.google.com/complete/search?client=firefox&ie=utf-8&oe=utf-8&ds=yt&hl=en&q=${encodeURIComponent(q)}`,
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function suggestions(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      return JSON.parse(await res.text())[1] ?? [];
    } catch {
      await sleep(500);
    }
  }
  return [];
}

const tasks = [];
for (const [cluster, seeds] of Object.entries(clusters))
  for (const q of seeds)
    for (const [name, url] of Object.entries(sources)) tasks.push({ cluster, name, url: url(q) });

const scores = new Map();
async function worker() {
  while (tasks.length) {
    const { cluster, name, url } = tasks.shift();
    (await suggestions(url)).forEach((phrase, rank) => {
      const key = String(phrase).toLowerCase().trim();
      const e = scores.get(key) ?? { score: 0, sources: new Set(), clusters: new Set() };
      e.score += 10 - Math.min(rank, 9);
      e.sources.add(name);
      e.clusters.add(cluster);
      scores.set(key, e);
    });
    await sleep(60);
  }
}
await Promise.all(Array.from({ length: 6 }, worker));

const rows = [...scores]
  .map(([phrase, e]) => ({ phrase, score: e.score, sources: e.sources.size, cluster: [...e.clusters].join("+") }))
  .sort((a, b) => b.score - a.score);

const here = path.dirname(fileURLToPath(import.meta.url));
fs.writeFileSync(path.join(here, "blog-kw.json"), JSON.stringify(rows, null, 1));

const byCluster = {};
for (const r of rows) for (const c of r.cluster.split("+")) (byCluster[c] ??= []).push(r);
const ordered = Object.entries(byCluster)
  .map(([c, list]) => [c, list, list.reduce((s, r) => s + r.score, 0)])
  .sort((a, b) => b[2] - a[2]);
for (const [c, list, total] of ordered) {
  console.log(`\n## ${c}  (cluster total ${total}, ${list.length} phrases)`);
  for (const r of list.slice(0, 16)) console.log(`${String(r.score).padStart(4)}  ${r.sources}/5  ${r.phrase}`);
}
