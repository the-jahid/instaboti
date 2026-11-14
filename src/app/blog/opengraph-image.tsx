import { blogOgImage } from "@/lib/ogImage";

// A page that sets its own Open Graph fields does not inherit the home page's
// preview image, so the blog index needs one of its own.
export const alt = "Instaboti blog: Instagram chatbot and DM automation guides";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return blogOgImage({ tag: "Blog", title: "Instagram chatbot and DM automation guides" });
}
