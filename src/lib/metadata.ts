import type { Metadata } from "next";
import { site } from "@/lib/site";

type PageMeta = {
  title: string;
  /** Used for social previews when it should differ from the <title>. */
  socialTitle?: string;
  description: string;
  /** Path from the site root, e.g. "/blog". */
  path: string;
  keywords?: string[];
  article?: { published: string; modified: string; section: string };
};

// Every page below the home page must call this. The root layout's metadata
// sets canonical "/" and og:url "/", and a child page inherits both unless it
// sets its own, which would tell search engines the page is a copy of the home
// page.
export function pageMetadata({ title, socialTitle, description, path, keywords, article }: PageMeta): Metadata {
  const shared = {
    url: path,
    siteName: site.name,
    title: socialTitle ?? title,
    description,
    locale: "en_US",
  };
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.published,
          modifiedTime: article.modified,
          section: article.section,
          authors: [site.name],
        }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: socialTitle ?? title,
      description,
    },
  };
}
