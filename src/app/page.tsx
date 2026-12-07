import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronRight,
  FileText,
  Globe,
  Heart,
  BadgeCheck,
  MessageCircle,
  MessagesSquare,
  Minus,
  Play,
  Plus,
  Reply,
  Sparkles,
  Users,
} from "lucide-react";
import { StartButton } from "@/components/AuthControls";
import { Icon } from "@/components/Icon";
import { PhoneMock } from "@/components/PhoneMock";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { postPath, posts } from "@/lib/blog";
import { faqPage, jsonLdGraph, organizationId, siteEntities } from "@/lib/schema";
import { comparison, faqs, features, industries, site, steps, type Feature } from "@/lib/site";

const wrap = "mx-auto w-full max-w-[1032px] px-4 sm:px-6";
const h2 = "text-[32px] leading-[1.15] font-semibold text-ink sm:text-[40px] sm:leading-[48px]";
const lead = "mt-4 max-w-[36rem] text-[17px] leading-[1.7] text-muted";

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

// Heading on the left, one action on the right: the pattern every section uses.
function SectionHead({
  id,
  eyebrow,
  title,
  body,
  action,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  body?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && <p className="mb-2 text-[15px] text-muted">{eyebrow}</p>}
        <h2 id={id} className={h2}>
          {title}
        </h2>
        {body && <p className={lead}>{body}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

// One tile of the feature bento: copy on top, a small drawing underneath.
function Bento({
  feature,
  tone,
  className = "",
  children,
}: {
  feature: Feature;
  tone: "light" | "dark";
  className?: string;
  children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <li className={`relative flex flex-col md:min-h-[330px] overflow-hidden rounded-[22px] ${className}`}>
      <div className="p-6 pb-0">
        <h3 className={`text-[19px] font-semibold ${dark ? "text-white" : "text-ink"}`}>{feature.title}</h3>
        <p className={`mt-2.5 max-w-md text-[14.5px] leading-relaxed ${dark ? "text-white/75" : "text-ink/65"}`}>
          {feature.body}
        </p>
      </div>
      <div className="relative mt-auto flex flex-1 items-end justify-center px-6 pt-6" aria-hidden="true">
        {children}
      </div>
    </li>
  );
}

const glass = "rounded-2xl bg-white/80 shadow-[0_8px_24px_-8px_rgb(20_40_120/0.35)] ring-1 ring-white backdrop-blur";
const darkGlass = "rounded-xl bg-white/10 ring-1 ring-white/15 backdrop-blur";

export default function Home() {
  const [agent, commentDm, story, keywords, leads, knowledge, ...more] = features;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />

      <SiteHeader />

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="hero-glow">
          <div className={`${wrap} pt-16 pb-20 text-center sm:pt-20 lg:pt-24`}>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-[0_0_0_1px_rgb(22_22_24/0.08),0_1px_3px_rgb(22_22_24/0.06)]">
              <Sparkles className="size-3.5 text-brand" aria-hidden="true" />
              AI chatbot for Instagram DMs, comments & stories
            </p>
            <h1 className="brand-text mx-auto mt-7 max-w-[52rem] pb-1 text-[40px] leading-[1.12] font-semibold sm:text-[52px] lg:text-[60px] lg:leading-[72px]">
              The Instagram AI chatbot
              <br className="hidden sm:block" /> maker for business
            </h1>
            <p className="mx-auto mt-6 max-w-[38rem] text-[17px] leading-[1.75] text-ink/80 sm:text-lg">
              Build an AI agent that answers every Instagram DM, auto-replies to comments and story replies, captures
              leads and books appointments, 24/7. No code, live in minutes.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <StartButton className="btn-primary h-11 px-5 text-[15px]">Build your free chatbot</StartButton>
              <a href="#how-it-works" className="btn-secondary h-11 px-5 text-[15px]">
                <Play className="size-4" aria-hidden="true" /> See how it works
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-ink/70">
              {["Free to start", "No credit card", "No coding"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="size-4 text-brand" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>

            {/* Product preview + what it handles */}
            <div className="mt-16 grid gap-5 text-left lg:grid-cols-[1.55fr_1fr]">
              <div className="card-deep flex items-center justify-center rounded-[24px] px-6 py-10 sm:px-12 sm:py-14">
                <PhoneMock />
              </div>
              <section
                aria-label="What Instaboti automates"
                className="flex flex-col rounded-[24px] bg-white p-7 shadow-[0_0_0_1px_rgb(22_22_24/0.06),0_10px_30px_-12px_rgb(20_40_120/0.18)]"
              >
                <p className="text-[15px] leading-relaxed text-ink/80">
                  One AI agent works your whole Instagram inbox, so every message gets a real answer in seconds.
                </p>
                <ul className="mt-6 space-y-5">
                  {[
                    { icon: MessageCircle, t: "Instagram DM automation", d: "Answers questions about products, prices and policies." },
                    { icon: MessagesSquare, t: "Comment auto reply", d: "Replies under posts and Reels, then follows up by DM." },
                    { icon: Reply, t: "Story reply automation", d: "Thanks people for reactions and mentions, on brand." },
                    { icon: Users, t: "Lead generation in DMs", d: "Collects names, emails and numbers in the chat." },
                  ].map(({ icon: I, t, d }) => (
                    <li key={t} className="flex gap-3.5">
                      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-tint text-brand ring-1 ring-[#dfe6f7]">
                        <I className="size-[18px]" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-[15px] font-semibold text-ink">{t}</span>
                        <span className="mt-0.5 block text-sm leading-relaxed text-muted">{d}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto flex items-center gap-2 border-t border-line pt-5 text-[13px] text-muted">
                  <BadgeCheck className="size-4 text-brand" aria-hidden="true" />
                  Works with Instagram Business and Creator accounts
                </p>
              </section>
            </div>
          </div>
        </section>

        {/* Features: bento */}
        <section id="features" className={`${wrap} py-24 lg:py-32`}>
          <SectionHead
            title="Everything you need to automate Instagram DMs with AI"
            body="One Instagram chatbot builder for replies, sales and support. Your AI agent works every comment, story reply and direct message while you run the business."
            action={<StartButton className="btn-primary h-11 px-5 text-[15px]">Start free</StartButton>}
          />

          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <Bento feature={agent} tone="light" className="card-peach md:col-span-2">
              <div className="w-full max-w-md rounded-t-2xl bg-white/90 p-4 shadow-[0_-4px_24px_-8px_rgb(120_60_30/0.25)] ring-1 ring-white">
                <div className="mb-3 flex gap-1.5">
                  {["#e4ddd8", "#e4ddd8", "#e4ddd8"].map((c, i) => (
                    <span key={i} className="size-2 rounded-full" style={{ background: c }} />
                  ))}
                </div>
                <p className="w-fit max-w-[80%] rounded-[16px] bg-[#efeff1] px-3 py-1.5 text-[12.5px] text-ink">
                  Do you deliver on Sundays?
                </p>
                <p className="mt-2 ml-auto w-fit max-w-[85%] rounded-[16px] bg-brand px-3 py-1.5 text-[12.5px] text-white">
                  Yes! Sunday delivery runs 10am–4pm in the city 🚚
                </p>
                <p className="mt-2 text-right text-[11px] text-muted">Answered from your Shipping FAQ</p>
              </div>
            </Bento>

            <Bento feature={commentDm} tone="light" className="card-sky">
              <div className="mb-8 flex w-full flex-col gap-3">
                <div className={`${glass} px-4 py-2.5 text-[13px] text-ink`}>
                  <span className="font-semibold">maya.r</span> PRICE 🙏
                </div>
                <div className={`${glass} flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-ink ring-2 ring-brand/40`}>
                  <span className="grid size-5 place-items-center rounded-full bg-brand text-white">
                    <Check className="size-3" />
                  </span>
                  Sent you a DM
                </div>
              </div>
            </Bento>

            <Bento feature={story} tone="light" className="card-periwinkle">
              <div className="mb-10 flex h-20 items-center gap-2 rounded-2xl bg-[#3b4566]/90 px-6 text-xl font-semibold text-white shadow-[0_10px_30px_-8px_rgb(10_20_60/0.6)]">
                <Heart className="size-6 fill-white" /> Reply
              </div>
            </Bento>

            <Bento feature={keywords} tone="dark" className="card-night">
              <div className="mb-8 flex flex-wrap justify-center gap-2">
                {["PRICE", "LINK", "BOOK", "🔥", "INFO", "SIZE"].map((k) => (
                  <span key={k} className={`${darkGlass} px-3 py-1.5 text-[12.5px] font-semibold tracking-wide text-white`}>
                    {k}
                  </span>
                ))}
              </div>
            </Bento>

            <Bento feature={leads} tone="dark" className="card-indigo">
              <div className={`${darkGlass} mb-8 w-full space-y-2 p-4 text-[12.5px] text-white/85`}>
                <p className="flex items-center justify-between">
                  <span className="font-semibold text-white">New lead</span>
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px]">from DM</span>
                </p>
                <p className="h-2 w-3/4 rounded-full bg-white/25" />
                <p className="h-2 w-1/2 rounded-full bg-white/20" />
                <p className="h-2 w-2/3 rounded-full bg-white/15" />
              </div>
            </Bento>

            <Bento feature={knowledge} tone="dark" className="card-ocean md:col-span-2">
              <div className="w-full max-w-md overflow-hidden rounded-t-2xl bg-white shadow-[0_-6px_30px_-8px_rgb(10_20_60/0.5)]">
                {[
                  { i: Globe, n: "sandandlinen.store", s: "Website" },
                  { i: FileText, n: "Price list.pdf", s: "File" },
                  { i: FileText, n: "Shipping & returns FAQ", s: "Text" },
                ].map(({ i: I, n, s }) => (
                  <p key={n} className="flex items-center gap-3 border-b border-line px-4 py-2.5 text-[13px] text-ink last:border-0">
                    <I className="size-4 text-brand" />
                    <span className="flex-1 truncate font-medium">{n}</span>
                    <span className="text-[11px] text-muted">{s}</span>
                  </p>
                ))}
              </div>
            </Bento>
          </ul>
        </section>

        {/* Features: sell, book, support */}
        <section className="section-haze">
          <div className={`${wrap} pb-24 lg:pb-32`}>
            <SectionHead
              title="Sell, book and support, right in the DM"
              body="Take orders, fill your calendar and keep a human in the loop. In any language, with the numbers to prove it works."
              action={
                <a href="#how-it-works" className="btn-secondary h-11 px-5 text-[15px]">
                  See how it works
                </a>
              }
            />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((f) => (
                <li
                  key={f.title}
                  className="overflow-hidden rounded-[20px] bg-white shadow-[0_0_0_1px_rgb(22_22_24/0.07),0_8px_24px_-14px_rgb(20_40_120/0.2)]"
                >
                  <h3 className="flex items-center gap-3 border-b border-line px-5 py-4 text-[16px] font-semibold text-ink">
                    <Icon name={f.icon} className="size-[18px] shrink-0 text-brand" />
                    {f.title}
                  </h3>
                  <p className="h-full bg-[linear-gradient(180deg,#f7f9fe,#eaf0fd)] px-5 pt-4 pb-7 text-[14.5px] leading-relaxed text-ink/70">
                    {f.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className={`${wrap} py-24 lg:py-32`}>
          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <h2 className={h2}>How to make an Instagram chatbot in 3 steps</h2>
              <p className={lead}>
                No developers, no flowcharts to maintain. If you can write an FAQ, you can launch an Instagram AI agent.
              </p>
              <ol className="mt-8 space-y-6">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold text-brand ring-1 ring-brand/30">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-[16px] font-semibold text-ink">{s.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <StartButton className="btn-secondary mt-9 h-11 px-5 text-[15px]">Build your chatbot</StartButton>
            </div>

            <div className="card-deep rounded-[24px] p-6 sm:p-10" aria-hidden="true">
              <div className="mx-auto max-w-sm space-y-3">
                {[
                  { n: "1", t: "Instagram connected", d: "@sandandlinen.store · Business account", done: true },
                  { n: "2", t: "AI trained", d: "Website, price list, shipping FAQ", done: true },
                  { n: "3", t: "Live", d: "Replying to DMs, comments and story replies", done: true },
                ].map((r) => (
                  <div key={r.n} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_10px_30px_-10px_rgb(3_10_40/0.6)]">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-tint text-sm font-semibold text-brand">
                      {r.n}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold text-ink">{r.t}</span>
                      <span className="block truncate text-[12.5px] text-muted">{r.d}</span>
                    </span>
                    <span className="grid size-6 place-items-center rounded-full bg-emerald-500 text-white">
                      <Check className="size-3.5" />
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-[13px] text-white ring-1 ring-white/15">
                  <span className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-400" /> AI agent on
                  </span>
                  <span className="text-white/70">24/7</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section id="use-cases" className="section-haze">
          <div className={`${wrap} pb-24 lg:pb-32`}>
            <SectionHead
              title="An Instagram bot for every kind of business"
              body="Built for business owners, social media managers and agencies who get more DMs than they can answer."
            />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {industries.map((u) => (
                <li
                  key={u.title}
                  className="flex flex-col rounded-[20px] bg-white p-6 shadow-[0_0_0_1px_rgb(22_22_24/0.07),0_8px_24px_-14px_rgb(20_40_120/0.18)]"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-tint text-brand ring-1 ring-[#dfe6f7]">
                    <Icon name={u.icon} className="size-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-ink">{u.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{u.body}</p>
                  {u.href && (
                    <Link
                      href={u.href}
                      className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-brand hover:underline"
                    >
                      {u.linkLabel} <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Comparison */}
        <section aria-labelledby="compare-heading" className={`${wrap} pb-24 lg:pb-32`}>
          <SectionHead
            id="compare-heading"
            eyebrow="Compare"
            title="Instagram auto reply, done properly"
            body="Instagram’s built-in quick replies and away messages send the same fixed text to everyone. An AI chatbot reads each message and answers it."
          />
          <div className="mt-10 overflow-x-auto rounded-[20px] bg-white shadow-[0_0_0_1px_rgb(22_22_24/0.07),0_10px_30px_-16px_rgb(20_40_120/0.2)]">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="bg-tint text-ink">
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
                      <td key={i} className={`px-5 py-3.5 text-center ${i === 0 ? "bg-tint/50" : ""}`}>
                        {v ? (
                          <Check className="mx-auto size-5 text-brand" aria-label="Yes" />
                        ) : (
                          <Minus className="mx-auto size-5 text-muted/40" aria-label="No" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section-haze">
          <div className="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:pb-32">
            <p className="text-center text-[15px] text-muted">FAQ</p>
            <h2 className={`${h2} mt-2 text-center`}>Instagram chatbot questions, answered</h2>
            <div className="mt-10 divide-y divide-line rounded-[20px] bg-white shadow-[0_0_0_1px_rgb(22_22_24/0.07),0_10px_30px_-16px_rgb(20_40_120/0.2)]">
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
          </div>
        </section>

        {/* Guides */}
        <section aria-labelledby="guides-heading" className={`${wrap} pb-24 lg:pb-32`}>
          <SectionHead
            id="guides-heading"
            eyebrow="Guides"
            title="Learn Instagram DM automation"
            body="Step-by-step guides with Meta’s current rules, real prices and messages you can copy."
            action={
              <Link href="/blog" className="inline-flex items-center gap-1 text-[15px] font-medium text-brand hover:underline">
                All guides <ChevronRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={postPath(post)}
                  className="block h-full rounded-[20px] bg-white p-6 shadow-[0_0_0_1px_rgb(22_22_24/0.07),0_8px_24px_-16px_rgb(20_40_120/0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgb(22_22_24/0.1),0_16px_36px_-16px_rgb(20_40_120/0.3)]"
                >
                  <p className="text-xs font-medium text-brand">{post.tag}</p>
                  <h3 className="mt-2 text-[17px] leading-snug font-semibold text-ink">{post.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{post.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Final CTA, flowing into the dark footer */}
        <section className="cta-night text-white">
          <div className={`${wrap} py-24 text-center lg:py-28`}>
            <h2 className="mx-auto max-w-3xl text-[34px] leading-[1.15] font-semibold sm:text-[48px]">
              Turn Instagram DMs into customers, on autopilot
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-white/65">
              Launch your Instagram AI chatbot today and never leave a comment, story reply or DM unanswered again.
            </p>
            <div className="mt-9 flex justify-center">
              <StartButton className="inline-flex h-11 items-center gap-2 rounded-[12px] bg-white px-5 text-[15px] font-semibold text-ink transition hover:bg-white/90">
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
