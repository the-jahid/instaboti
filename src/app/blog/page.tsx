import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { formatDate, postPath, posts, readMinutes } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { blogId, breadcrumbs, jsonLdGraph, organizationId, siteEntities } from "@/lib/schema";
import { site } from "@/lib/site";

const title = "Instagram Chatbot & DM Automation Guides";
const description =
  "Plain guides to Instagram chatbots and DM automation: how to make a chatbot, Meta's messaging rules, comment-to-DM, auto reply examples and tool pricing.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/blog" });

function structuredData() {
  return jsonLdGraph([
    ...siteEntities(),
    {
      "@type": "Blog",
      "@id": blogId,
      url: `${site.url}/blog`,
      name: `${site.name} blog`,
      description,
      inLanguage: "en",
      publisher: { "@id": organizationId },
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        "@id": `${site.url}${postPath(post)}#article`,
        headline: post.title,
        description: post.description,
        url: `${site.url}${postPath(post)}`,
        datePublished: post.published,
        dateModified: post.updated,
      })),
    },
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ]),
  ]);
}

export default function BlogIndexPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData() }} />
      <SiteHeader />

      <main className="flex-1">
        <section className="hero-glow">
          <div className="mx-auto max-w-4xl px-4 pt-14 pb-10 sm:px-6 lg:pt-20">
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">Blog</p>
            <h1 className="font-display mt-3 text-4xl leading-[1.05] font-extrabold tracking-tight text-ink sm:text-5xl">
              Instagram chatbot and DM automation guides
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              How Instagram chatbots work, what Meta allows, and how to set up replies to DMs, comments and stories.
              Every guide links its sources and shows the date its facts were checked.
            </p>
          </div>
        </section>

        <section aria-label="All guides" className="mx-auto max-w-4xl px-4 pb-24 sm:px-6">
          <ul className="space-y-5">
            {posts.map((post) => (
              <li key={post.slug}>
                <article className="group relative rounded-3xl border border-line bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-fuchsia-900/5 sm:p-8">
                  <p className="text-xs font-semibold tracking-wide text-brand uppercase">{post.tag}</p>
                  <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-ink">
                    <Link href={postPath(post)} className="after:absolute after:inset-0">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted">{post.description}</p>
                  <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                    <span>
                      Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{readMinutes(post)} min read</span>
                    <span className="ml-auto inline-flex items-center gap-1 font-semibold text-brand">
                      Read guide <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
