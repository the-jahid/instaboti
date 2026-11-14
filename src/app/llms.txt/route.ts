import { formatDate, postPath, posts } from "@/lib/blog";
import { faqs, features, site } from "@/lib/site";

// /llms.txt: a plain-text summary of the site for AI assistants, in the
// llmstxt.org layout. It is built from the same data as the pages, so it
// can't go stale, and it is prerendered at build time like the rest of the
// site.
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} is an Instagram AI chatbot maker for businesses, creators and agencies. ${site.description}`,
    "",
    `${site.name} works on Instagram only and is not affiliated with or endorsed by Meta. It is free to start and needs no credit card or coding.`,
    "",
    "## Product",
    "",
    `- [${site.name} home page](${site.url}/): ${site.shortTitle}. Features, how it works, use cases and FAQ.`,
    "",
    "### What it does",
    "",
    ...features.map((f) => `- ${f.title}: ${f.body}`),
    "",
    "### Common questions",
    "",
    ...faqs.flatMap((f) => [`- Q: ${f.q}`, `  A: ${f.a}`]),
    "",
    "## Guides",
    "",
    `- [All guides](${site.url}/blog): Instagram chatbot and DM automation guides.`,
    ...posts.flatMap((post) => [
      "",
      `### [${post.title}](${site.url}${postPath(post)})`,
      "",
      `Facts checked on ${formatDate(post.updated)}. ${post.description}`,
      "",
      `Short answer: ${post.answer}`,
      "",
      ...post.takeaways.map((t) => `- ${t}`),
    ]),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
