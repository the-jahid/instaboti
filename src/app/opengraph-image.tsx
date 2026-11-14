import { ImageResponse } from "next/og";

export const alt = "Instaboti: Instagram AI chatbot maker for business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 800 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
            }}
          >
            💬
          </div>
          Instaboti
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Instagram AI Chatbot Maker for Business
          </div>
          <div style={{ fontSize: 34, opacity: 0.9 }}>
            Auto-reply to DMs, comments & story replies. Capture leads 24/7.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
