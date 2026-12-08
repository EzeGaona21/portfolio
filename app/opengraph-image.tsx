import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Vista previa al compartir el sitio (LinkedIn, WhatsApp, etc.), con foto de perfil. */
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/profile/ezequiel-gaona-og.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 80px",
          background:
            "radial-gradient(circle at 80% 30%, rgba(79,124,255,0.42), transparent 45%), radial-gradient(circle at 70% 90%, rgba(139,92,246,0.35), transparent 45%), #080a12",
          color: "#e8ebf4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ fontSize: 30, color: "#22d3ee", letterSpacing: 6, textTransform: "uppercase" }}>
            {site.name}
          </div>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, marginTop: 14 }}>
            {site.role}
          </div>
          <div style={{ fontSize: 30, color: "#9aa3ba", marginTop: 26, lineHeight: 1.35 }}>{site.tagline}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 34, fontSize: 24, color: "#c7d2fe" }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, background: "#34d399" }} />
            {site.location.short}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            padding: 5,
            borderRadius: 40,
            background: "linear-gradient(135deg,#4f7cff,#8b5cf6,#22d3ee)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc} width={300} height={375} alt="" style={{ borderRadius: 36, objectFit: "cover" }} />
        </div>
      </div>
    ),
    size,
  );
}
