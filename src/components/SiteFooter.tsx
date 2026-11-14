import Link from "next/link";
import { Logo } from "@/components/Logo";
import { siteNav } from "@/components/SiteHeader";
import { postPath, posts } from "@/lib/blog";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_0.8fr_1.6fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted">
            Instagram AI chatbot maker for businesses, creators and agencies.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold text-ink">Product</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {siteNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-foreground">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Guides">
          <p className="text-sm font-semibold text-ink">Guides</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={postPath(p)} className="hover:text-foreground">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted sm:px-6">
          © {site.name}. Instagram is a trademark of Meta Platforms, Inc. {site.name} is not affiliated with or
          endorsed by Meta.
        </p>
      </div>
    </footer>
  );
}
