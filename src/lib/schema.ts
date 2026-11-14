// Structured data (JSON-LD) shared by every public page. Search engines and AI
// assistants read it to learn who publishes the site and what each page is.

import { site } from "@/lib/site";

export const organizationId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;
export const blogId = `${site.url}/blog#blog`;

/** The publisher and the site. Goes in every page's @graph. */
export function siteEntities() {
  return [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: site.url,
      name: site.name,
      publisher: { "@id": organizationId },
      inLanguage: "en",
    },
  ];
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqPage(faqs: { q: string; a: string }[], id?: string) {
  return {
    "@type": "FAQPage",
    ...(id && { "@id": id }),
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Serialises a @graph for a <script type="application/ld+json"> tag. */
export function jsonLdGraph(graph: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
