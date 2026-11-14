import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { postPath, posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist. Try the home page or one of our Instagram chatbot guides.",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="hero-glow flex-1">
        <div className="mx-auto max-w-2xl px-4 py-24 sm:px-6">
          <p className="text-sm font-semibold tracking-wide text-brand uppercase">Error 404</p>
          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            We can’t find that page
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            The link may be old or mistyped. These pages do exist:
          </p>
          <ul className="mt-6 space-y-3">
            <li>
              <Link href="/" className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
                Instaboti home <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={postPath(post)} className="text-foreground/85 underline decoration-line underline-offset-4 hover:text-brand">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
