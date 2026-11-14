import { getPost, posts } from "@/lib/blog";
import { blogOgImage } from "@/lib/ogImage";

export const alt = "Instaboti blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return blogOgImage({
    tag: post?.tag ?? "Blog",
    title: post?.title ?? "Instagram chatbot and DM automation guides",
  });
}
