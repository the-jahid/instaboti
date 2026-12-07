import Link from "next/link";
import { HeaderAuth } from "@/components/AuthControls";
import { Logo } from "@/components/Logo";

// One list for the header and the footer, on every page. Section links carry
// the leading "/" so they also work from the blog.
export const siteNav = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#use-cases", label: "Use cases" },
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-[1032px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" aria-label="Instaboti home" className="text-ink">
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] font-medium text-ink/85 md:flex">
            {siteNav.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-ink">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <HeaderAuth />
      </div>
    </header>
  );
}
