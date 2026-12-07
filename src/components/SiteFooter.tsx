import Link from "next/link";
import { Logo } from "@/components/Logo";
import { siteNav } from "@/components/SiteHeader";
import { postPath, posts } from "@/lib/blog";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto grid max-w-[1032px] gap-12 border-t border-white/10 px-4 pt-16 pb-12 sm:px-6 md:grid-cols-[1fr_0.7fr_2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            Instagram AI chatbot maker for businesses, creators and agencies.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-[15px] font-semibold">Product</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/65">
            {siteNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Guides">
          <p className="text-[15px] font-semibold">Guides</p>
          <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-sm text-white/65 sm:grid-cols-2">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={postPath(p)} className="hover:text-white">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1032px] px-4 py-6 text-xs text-white/50 sm:px-6">
          © {site.name}. Instagram is a trademark of Meta Platforms, Inc. {site.name} is not affiliated with or
          endorsed by Meta.
        </p>
      </div>
    </footer>
  );
}
