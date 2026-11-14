import Link from "next/link";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { StartButton } from "@/components/AuthControls";
import { Icon } from "@/components/Icon";
import { PhoneMock } from "@/components/PhoneMock";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { postPath, posts } from "@/lib/blog";
import { faqPage, jsonLdGraph, organizationId, siteEntities } from "@/lib/schema";
import { comparison, faqs, features, industries, site, steps } from "@/lib/site";

const primaryCta =
  "brand-gradient inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-pink-500/25 transition hover:opacity-90";

function jsonLd() {
  return jsonLdGraph([
    ...siteEntities(),
    {
      "@type": "SoftwareApplication",
      name: `${site.name}: Instagram AI Chatbot Maker`,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Instagram chatbot builder",
      operatingSystem: "Web",
      url: site.url,
      description: site.description,
      featureList: features.map((f) => f.title),
      publisher: { "@id": organizationId },
    },
    faqPage(faqs),
  ]);
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />

      <SiteHeader />

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="hero-glow">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20 lg:pb-28">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1 text-xs font-semibold text-brand-deep">
                <span className="brand-gradient size-2 rounded-full" aria-hidden="true" />
                AI chatbot for Instagram DMs, comments & stories
              </p>
              <h1 className="font-display mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                The <span className="brand-text">Instagram AI chatbot</span> maker for business
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Build an AI agent that answers every Instagram DM, auto-replies to comments and story replies, captures
                leads and books appointments, 24/7. No code, live in minutes.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <StartButton className={primaryCta}>
                  Build your free chatbot <ArrowRight className="size-4" aria-hidden="true" />
                </StartButton>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center rounded-full border border-line bg-white px-6 py-3.5 text-base font-semibold text-ink hover:border-foreground/30"
                >
                  See how it works
                </a>
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                {["Free to start", "No credit card", "No coding"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check className="size-4 text-emerald-600" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <PhoneMock />
          </div>
        </section>

        {/* Capability strip */}
        <section aria-label="What Instaboti automates" className="border-y border-line bg-white">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 text-center text-sm font-semibold text-ink sm:px-6 md:grid-cols-4">
            {["Instagram DM automation", "Comment auto reply", "Story reply automation", "Lead generation in DMs"].map(
              (t) => (
                <li key={t} className="py-5">
                  {t}
                </li>
              ),
            )}
          </ul>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">Features</p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Everything you need to automate Instagram DMs with AI
            </h2>
            <p className="mt-4 text-lg text-muted">
              One Instagram chatbot builder for replies, sales and support. Your AI agent works every comment, story
              reply and direct message while you run the business.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <li
                key={f.title}
                className="group rounded-3xl border border-line bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-fuchsia-900/5"
              >
                <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-orange-100 to-fuchsia-100 text-brand">
                  <Icon name={f.icon} className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="bg-ink text-white">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-pink-300 uppercase">How it works</p>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                How to make an Instagram chatbot in 3 steps
              </h2>
              <p className="mt-4 text-lg text-white/70">
                No developers, no flowcharts to maintain. If you can write an FAQ, you can launch an Instagram AI agent.
              </p>
            </div>
            <ol className="mt-12 grid gap-5 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-3xl border border-white/10 bg-white/5 p-7">
                  <span className="brand-gradient grid size-10 place-items-center rounded-full text-sm font-bold">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/70">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Use cases */}
        <section id="use-cases" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">Use cases</p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              An Instagram bot for every kind of business
            </h2>
            <p className="mt-4 text-lg text-muted">
              Built for business owners, social media managers and agencies who get more DMs than they can answer.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((u) => (
              <li key={u.title} className="rounded-3xl border border-line bg-card p-6">
                <Icon name={u.icon} className="size-6 text-brand-deep" />
                <h3 className="mt-4 font-semibold text-ink">{u.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{u.body}</p>
                {u.href && (
                  <Link
                    href={u.href}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
                  >
                    {u.linkLabel} <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Comparison */}
        <section aria-labelledby="compare-heading" className="border-y border-line bg-white">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
            <div className="max-w-2xl">
              <h2
                id="compare-heading"
                className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
              >
                Instagram auto reply, done properly
              </h2>
              <p className="mt-4 text-lg text-muted">
                Instagram’s built-in quick replies and away messages send the same fixed text to everyone. An AI chatbot
                reads each message and answers it.
              </p>
            </div>
            <div className="mt-10 overflow-x-auto rounded-3xl border border-line">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead className="bg-[#faf6f9] text-ink">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Capability
                    </th>
                    {comparison.columns.map((c, i) => (
                      <th key={c} scope="col" className={`px-5 py-4 text-center font-semibold ${i === 0 ? "text-brand" : ""}`}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.rows.map((r) => (
                    <tr key={r.label} className="border-t border-line">
                      <th scope="row" className="px-5 py-3.5 font-medium text-ink">
                        {r.label}
                      </th>
                      {r.values.map((v, i) => (
                        <td key={i} className="px-5 py-3.5 text-center">
                          {v ? (
                            <Check className="mx-auto size-5 text-emerald-600" aria-label="Yes" />
                          ) : (
                            <Minus className="mx-auto size-5 text-muted/50" aria-label="No" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:py-28">
          <p className="text-center text-sm font-semibold tracking-wide text-brand uppercase">FAQ</p>
          <h2 className="font-display mt-3 text-center text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Instagram chatbot questions, answered
          </h2>
          <div className="mt-10 divide-y divide-line rounded-3xl border border-line bg-card">
            {faqs.map((f) => (
              <details key={f.q} className="faq group px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold text-ink">
                  <h3 className="text-base">{f.q}</h3>
                  <Plus className="faq-icon size-5 shrink-0 text-brand transition-transform" aria-hidden="true" />
                </summary>
                <p className="pb-5 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Guides */}
        <section aria-labelledby="guides-heading" className="border-t border-line bg-white">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold tracking-wide text-brand uppercase">Guides</p>
                <h2
                  id="guides-heading"
                  className="font-display mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
                >
                  Learn Instagram DM automation
                </h2>
                <p className="mt-4 text-lg text-muted">
                  Step-by-step guides with Meta’s current rules, real prices and messages you can copy.
                </p>
              </div>
              <Link href="/blog" className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
                All guides <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={postPath(post)}
                    className="block h-full rounded-3xl border border-line bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-fuchsia-900/5"
                  >
                    <p className="text-xs font-semibold tracking-wide text-brand uppercase">{post.tag}</p>
                    <h3 className="mt-2 text-lg font-semibold text-ink">{post.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{post.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 pb-20 sm:px-6 lg:pb-28">
          <div className="brand-gradient mx-auto max-w-6xl rounded-[2rem] px-6 py-14 text-center text-white sm:px-12 lg:py-20">
            <h2 className="font-display mx-auto max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
              Turn Instagram DMs into customers, on autopilot
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
              Launch your Instagram AI chatbot today and never leave a comment, story reply or DM unanswered again.
            </p>
            <div className="mt-9 flex justify-center">
              <StartButton className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-base font-semibold text-ink shadow-lg transition hover:bg-white/90">
                Start free <ArrowRight className="size-4" aria-hidden="true" />
              </StartButton>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
