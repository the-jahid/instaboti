import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { StartButton } from "@/components/AuthControls";
import { Blocks, Rich } from "@/components/blog/Blocks";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { formatDate, getPost, howToSteps, plain, postPath, posts, readMinutes, wordCount, type Post } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { blogId, breadcrumbs, faqPage, jsonLdGraph, organizationId, siteEntities } from "@/lib/schema";
import { site } from "@/lib/site";

// Every post is known at build time, so each page is prerendered once and
// served as a static file.
export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.metaTitle,
    socialTitle: post.title,
    description: post.description,
    path: postPath(post),
    keywords: post.keywords,
    article: { published: post.published, modified: post.updated, section: post.tag },
  });
}

function structuredData(post: Post) {
  const url = `${site.url}${postPath(post)}`;
  const steps = howToSteps(post);
  const graph: object[] = [
    ...siteEntities(),
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      abstract: post.answer,
      url,
      mainEntityOfPage: url,
      image: `${url}/opengraph-image`,
      datePublished: post.published,
      dateModified: post.updated,
      inLanguage: "en",
      articleSection: post.tag,
      keywords: post.keywords.join(", "),
      wordCount: wordCount(post),
      author: { "@id": organizationId },
      publisher: { "@id": organizationId },
      isPartOf: { "@id": blogId },
      citation: post.sources.map((s) => s.url),
    },
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: postPath(post) },
    ]),
    faqPage(
      post.faqs.map((f) => ({ q: f.q, a: plain(f.a) })),
      `${url}#faq`,
    ),
  ];
  if (post.howToName && steps.length > 0) {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: post.howToName,
      step: steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.title,
        text: plain(s.body),
      })),
    });
  }
  return jsonLdGraph(graph);
}

const h2 = "font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl";

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = post.related.map(getPost).filter((p): p is Post => p !== undefined);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(post) }} />
      <SiteHeader />

      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-4 pt-10 pb-20 sm:px-6 lg:pt-14">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </li>
              <li className="flex items-center gap-1.5">
                <Link href="/blog" className="hover:text-foreground">
                  Blog
                </Link>
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </li>
              <li aria-current="page" className="text-foreground/70">
                {post.tag}
              </li>
            </ol>
          </nav>

          <header className="mt-6">
            <h1 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight text-ink sm:text-[2.75rem]">
              {post.title}
            </h1>
            <p className="mt-4 text-sm text-muted">
              By the {site.name} team · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time> ·{" "}
              {readMinutes(post)} min read
            </p>
          </header>

          {/* The direct answer comes first: it is what a searcher wants and
              what an AI assistant quotes. */}
          <section aria-labelledby="short-answer" className="mt-8 rounded-3xl border border-line bg-card p-6 sm:p-7">
            <h2 id="short-answer" className="text-sm font-semibold tracking-wide text-brand uppercase">
              Short answer
            </h2>
            <p className="mt-2 text-lg leading-relaxed text-ink">{post.answer}</p>
          </section>

          <section aria-labelledby="key-facts" className="mt-6">
            <h2 id="key-facts" className="text-sm font-semibold tracking-wide text-brand-deep uppercase">
              Key facts
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-foreground/85 marker:text-brand">
              {post.takeaways.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <nav aria-label="On this page" className="mt-8 rounded-2xl bg-[#faf6f9] p-5">
            <p className="text-sm font-semibold text-ink">On this page</p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px] text-muted marker:text-muted/70">
              {post.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-brand">
                    {s.heading}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="hover:text-brand">
                  Frequently asked questions
                </a>
              </li>
            </ol>
          </nav>

          {post.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="mt-12">
              <h2 id={`${section.id}-heading`} className={h2}>
                {section.heading}
              </h2>
              <div className="mt-5">
                <Blocks blocks={section.blocks} />
              </div>
            </section>
          ))}

          <section id="faq" aria-labelledby="faq-heading" className="mt-14">
            <h2 id="faq-heading" className={h2}>
              Frequently asked questions
            </h2>
            <div className="mt-5 divide-y divide-line rounded-3xl border border-line bg-card">
              {post.faqs.map((f) => (
                <div key={f.q} className="px-6 py-5">
                  <h3 className="font-semibold text-ink">{f.q}</h3>
                  <p className="mt-2 leading-relaxed text-foreground/85">
                    <Rich text={f.a} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="sources" aria-labelledby="sources-heading" className="mt-14">
            <h2 id="sources-heading" className="text-xl font-semibold text-ink">
              Sources
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Facts, limits and prices on this page were checked against these pages on{" "}
              <time dateTime={post.updated}>{formatDate(post.updated)}</time>. Meta and other vendors change their
              rules and prices, so follow the links for the current version. {site.name} is not affiliated with Meta.
            </p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-muted">
              {post.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-line underline-offset-4 hover:text-brand"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <section className="brand-gradient mt-14 rounded-3xl px-6 py-10 text-center text-white sm:px-10">
            <h2 className="font-display mx-auto max-w-xl text-2xl font-extrabold tracking-tight sm:text-3xl">
              Build your Instagram AI chatbot
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-white/90">
              Answer DMs, comments and story replies from your own business information. Free to start, no credit
              card.
            </p>
            <div className="mt-6 flex justify-center">
              <StartButton className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-semibold text-ink shadow-lg transition hover:bg-white/90">
                Start free <ArrowRight className="size-4" aria-hidden="true" />
              </StartButton>
            </div>
          </section>

          {related.length > 0 && (
            <section aria-labelledby="keep-reading" className="mt-14">
              <h2 id="keep-reading" className="text-xl font-semibold text-ink">
                Keep reading
              </h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={postPath(p)}
                      className="block h-full rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-fuchsia-900/5"
                    >
                      <p className="text-xs font-semibold tracking-wide text-brand uppercase">{p.tag}</p>
                      <p className="mt-2 font-semibold text-ink">{p.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.description}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
