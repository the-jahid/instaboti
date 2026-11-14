import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { posts } from "@/lib/blog";

const postSlugs = new Set(posts.map((post) => post.slug));
const postPath = /^\/blog\/([^/]+)(?:\/opengraph-image)?\/?$/;

// Next.js 16 renamed the `middleware` file convention to `proxy`.
export default clerkMiddleware((_auth, request) => {
  // A blog URL that matches no post must answer with a real 404. The post page
  // can't do that itself: its shell is sent first with a 200 status, and the
  // status can't change once the response has started. Checking the slug here,
  // before any rendering, lets search engines see a proper "not found".
  // (/blog/opengraph-image is the blog index's own preview image, not a post.)
  const slug = request.nextUrl.pathname.match(postPath)?.[1];
  if (slug && slug !== "opengraph-image" && !postSlugs.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url));
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|txt|xml)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
