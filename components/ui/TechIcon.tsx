import {
  siAndroidstudio,
  siApachemaven,
  siCss,
  siDocker,
  siExpress,
  siFastapi,
  siFirebase,
  siGit,
  siGithub,
  siGooglecloud,
  siHtml5,
  siJavascript,
  siJupyter,
  siKotlin,
  siMysql,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siOpenjdk,
  siPandas,
  siPostgresql,
  siPython,
  siReact,
  siScikitlearn,
  siSpringboot,
  siSqlalchemy,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import type { TechIconId } from "@/data/skills";

/** Íconos oficiales (Simple Icons). "sql" no tiene logo oficial: se dibuja un ícono de base de datos. */
const icons: Record<Exclude<TechIconId, "sql">, SimpleIcon> = {
  python: siPython,
  javascript: siJavascript,
  typescript: siTypescript,
  java: siOpenjdk,
  kotlin: siKotlin,
  nextjs: siNextdotjs,
  react: siReact,
  tailwind: siTailwindcss,
  html: siHtml5,
  css: siCss,
  nodejs: siNodedotjs,
  express: siExpress,
  fastapi: siFastapi,
  sqlalchemy: siSqlalchemy,
  springboot: siSpringboot,
  postgresql: siPostgresql,
  supabase: siSupabase,
  mysql: siMysql,
  sqlite: siSqlite,
  firebase: siFirebase,
  pandas: siPandas,
  numpy: siNumpy,
  scikitlearn: siScikitlearn,
  jupyter: siJupyter,
  n8n: siN8n,
  git: siGit,
  github: siGithub,
  docker: siDocker,
  vercel: siVercel,
  androidstudio: siAndroidstudio,
  maven: siApachemaven,
  googlecloud: siGooglecloud,
};

const SQL_COLOR = "#7dd3fc";

/**
 * Color oficial ajustado para fondo oscuro: los logos negros o muy oscuros
 * (Next.js, Vercel, GitHub, SQLite, pandas…) se aclaran para seguir siendo legibles.
 */
export function techColor(id: TechIconId): string {
  if (id === "sql") return SQL_COLOR;
  const hex = icons[id].hex;
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  if (lum < 0.08) return "#eef1f8";
  if (lum < 0.3) {
    const mix = (c: number) => Math.round(c + (255 - c) * 0.5);
    return `rgb(${mix(r)} ${mix(g)} ${mix(b)})`;
  }
  return `#${hex}`;
}

export function TechIcon({ id, size = 40, className }: { id: TechIconId; size?: number; className?: string }) {
  const color = techColor(id);
  if (id === "sql") {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        aria-hidden
        fill="none"
        stroke={color}
        strokeWidth={1.8}
      >
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden fill={color}>
      <path d={icons[id].path} />
    </svg>
  );
}
