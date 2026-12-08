import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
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
          padding: "72px 80px",
          background:
            "radial-gradient(circle at 82% 30%, rgba(79,124,255,0.45), transparent 45%), radial-gradient(circle at 70% 85%, rgba(139,92,246,0.35), transparent 45%), #080a12",
          color: "#e8ebf4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg,#4f7cff,#8b5cf6,#22d3ee)",
              fontSize: 26,
              fontWeight: 700,
              color: "white",
            }}
          >
            EG
          </div>
          <div style={{ fontSize: 28, color: "#9aa3ba", letterSpacing: 4, textTransform: "uppercase" }}>
            {site.location.short}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 40, color: "#22d3ee", letterSpacing: 8, textTransform: "uppercase" }}>
            {site.name}
          </div>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4, lineHeight: 1.05, marginTop: 12 }}>
            {site.role}
          </div>
          <div style={{ fontSize: 32, color: "#9aa3ba", marginTop: 24, maxWidth: 900 }}>{site.tagline}</div>
        </div>
      </div>
    ),
    size,
  );
}
