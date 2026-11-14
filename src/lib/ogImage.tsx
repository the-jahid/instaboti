import { ImageResponse } from "next/og";

// The social preview shared by the blog index and every post: a tag and a
// title on the brand gradient.
export function blogOgImage({ tag, title }: { tag: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "white",
          backgroundImage: "linear-gradient(120deg, #fa7e1e 0%, #d62976 45%, #962fbf 75%, #4f5bd5 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800 }}>Instaboti</div>
          <div
            style={{
              display: "flex",
              padding: "10px 26px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.2)",
              fontSize: 28,
              fontWeight: 600,
            }}
          >
            {tag}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 62, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5 }}>
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 30, opacity: 0.9 }}>Instagram AI chatbot maker for business</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
