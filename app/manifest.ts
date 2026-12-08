import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.role}`,
    short_name: site.name,
    description: site.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#080a12",
    theme_color: "#080a12",
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png" }],
  };
}
