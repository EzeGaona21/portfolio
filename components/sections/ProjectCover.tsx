import { Camera, Sparkles } from "lucide-react";
import Image from "next/image";
import { ProjectMockup } from "@/components/mockups/ProjectMockup";
import type { Project } from "@/data/projects";
import { cn, hexToRgbChannels, seededRandom } from "@/lib/utils";

export type CoverKind = "screenshot" | "concept" | "illustration";

export function getCoverKind(project: Project): CoverKind {
  if (project.cover === "concept" && project.mockup) return "concept";
  if (project.images.length > 0) return "screenshot";
  if (project.mockup) return "concept";
  return "illustration";
}

/** Etiqueta que distingue capturas reales de imágenes conceptuales. */
export function CoverBadge({ kind, className }: { kind: CoverKind; className?: string }) {
  if (kind === "illustration") return null;
  const concept = kind === "concept";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.65rem] font-medium uppercase tracking-[0.12em] backdrop-blur-md",
        concept
          ? "border-violet/40 bg-ink/75 text-[#c4b5fd]"
          : "border-success/40 bg-ink/75 text-success",
        className,
      )}
    >
      {concept ? <Sparkles size={12} aria-hidden /> : <Camera size={12} aria-hidden />}
      {concept ? "Concepto visual" : "Captura real"}
    </span>
  );
}

/**
 * Portada del proyecto, por prioridad:
 * 1. Captura real (`project.images[0]`).
 * 2. Mockup conceptual (`project.mockup`), rotulado como concepto y con marca de agua.
 * 3. Ilustración generativa abstracta (`project.visual`).
 */
export function ProjectCover({
  project,
  className,
  priority = false,
  showBadge = true,
  sizes = "(min-width: 1024px) 560px, 100vw",
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  showBadge?: boolean;
  sizes?: string;
}) {
  const rgb = hexToRgbChannels(project.accent);
  const image = project.images[0];
  const kind = getCoverKind(project);

  return (
    <div
      className={cn("relative isolate overflow-hidden bg-ink-2", className)}
      style={{ ["--accent" as string]: rgb }}
    >
      {showBadge && <CoverBadge kind={kind} className="absolute left-3 top-3 z-20" />}
      {kind === "concept" && project.mockup ? (
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <ProjectMockup kind={project.mockup} />
        </div>
      ) : image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_80%_0%,rgb(var(--accent)/0.32),transparent_55%),radial-gradient(90%_80%_at_0%_100%,rgb(139_92_246/0.18),transparent_60%)]" />
          <div className="bg-grid absolute inset-0 opacity-70 [background-size:28px_28px] [mask-image:linear-gradient(180deg,#000,transparent)]" />
          <svg
            viewBox="0 0 400 250"
            className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            role="img"
            aria-label={`Ilustración del proyecto ${project.shortTitle}`}
          >
            <Visual kind={project.visual} accent={project.accent} />
          </svg>
        </>
      )}
      {kind === "illustration" && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-2/80 to-transparent" />
      )}
    </div>
  );
}

function Visual({ kind, accent }: { kind: Project["visual"]; accent: string }) {
  switch (kind) {
    case "analytics":
      return <Analytics accent={accent} />;
    case "neural":
      return <Neural accent={accent} />;
    case "fitness":
      return <Fitness accent={accent} />;
    case "pharma":
      return <Pharma accent={accent} />;
    case "sports":
      return <Sports accent={accent} />;
  }
}

function Sports({ accent }: { accent: string }) {
  return (
    <g fill="none" stroke={accent} strokeWidth={2} strokeOpacity={0.8}>
      <rect x={60} y={45} width={280} height={160} rx={6} />
      <line x1={200} y1={45} x2={200} y2={205} />
      <circle cx={200} cy={125} r={28} />
      <rect x={60} y={90} width={40} height={70} />
      <rect x={300} y={90} width={40} height={70} />
      <circle cx={240} cy={150} r={7} fill="#e8ebf4" stroke="none" />
    </g>
  );
}

function Panel({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <rect x={x} y={y} width={w} height={h} rx={10} fill="rgb(17 21 36 / 0.75)" stroke="rgb(148 163 214 / 0.18)" />
  );
}

function Analytics({ accent }: { accent: string }) {
  const bars = [38, 62, 48, 80, 66, 96, 74, 110];
  return (
    <g>
      <Panel x={40} y={40} w={220} h={170} />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={60 + i * 24}
          y={190 - h}
          width={14}
          height={h}
          rx={3}
          fill={accent}
          opacity={0.35 + i * 0.08}
        />
      ))}
      <polyline
        points="60,150 84,128 108,138 132,104 156,116 180,82 204,96 228,62"
        fill="none"
        stroke="#22d3ee"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[[228, 62]].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r={5} fill="#22d3ee" />
      ))}
      <Panel x={276} y={40} w={92} h={50} />
      <rect x={290} y={54} width={36} height={6} rx={3} fill="rgb(148 163 214 / 0.4)" />
      <rect x={290} y={68} width={58} height={10} rx={3} fill={accent} />
      <Panel x={276} y={102} w={92} h={108} />
      <circle cx={322} cy={156} r={30} fill="none" stroke="rgb(148 163 214 / 0.15)" strokeWidth={10} />
      <circle
        cx={322}
        cy={156}
        r={30}
        fill="none"
        stroke={accent}
        strokeWidth={10}
        strokeDasharray="130 189"
        transform="rotate(-90 322 156)"
        strokeLinecap="round"
      />
    </g>
  );
}

function Neural({ accent }: { accent: string }) {
  const rand = seededRandom(42);
  const nodes = Array.from({ length: 18 }, () => ({
    x: 50 + rand() * 300,
    y: 35 + rand() * 180,
  }));
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    nodes.forEach((b, j) => {
      if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < 95) edges.push([i, j]);
    });
  });
  return (
    <g>
      {edges.map(([i, j]) => (
        <line
          key={`${i}-${j}`}
          x1={nodes[i].x}
          y1={nodes[i].y}
          x2={nodes[j].x}
          y2={nodes[j].y}
          stroke={accent}
          strokeOpacity={0.35}
          strokeWidth={1}
        />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={i % 4 === 0 ? 6 : 3.5} fill={i % 4 === 0 ? "#22d3ee" : accent} />
      ))}
      <circle cx={200} cy={125} r={34} fill="rgb(17 21 36 / 0.85)" stroke={accent} strokeWidth={1.5} />
      <path
        d="M200 105 l5 13 13 5 -13 5 -5 13 -5 -13 -13 -5 13 -5z"
        fill="#e8ebf4"
      />
    </g>
  );
}

function Fitness({ accent }: { accent: string }) {
  const rings = [
    { r: 70, dash: "320 440", color: accent },
    { r: 52, dash: "220 327", color: "#4f7cff" },
    { r: 34, dash: "170 214", color: "#8b5cf6" },
  ];
  return (
    <g>
      {rings.map((ring) => (
        <g key={ring.r}>
          <circle cx={130} cy={125} r={ring.r} fill="none" stroke="rgb(148 163 214 / 0.12)" strokeWidth={12} />
          <circle
            cx={130}
            cy={125}
            r={ring.r}
            fill="none"
            stroke={ring.color}
            strokeWidth={12}
            strokeDasharray={ring.dash}
            strokeLinecap="round"
            transform="rotate(-90 130 125)"
          />
        </g>
      ))}
      <Panel x={236} y={60} w={132} h={130} />
      <polyline
        points="250,140 268,140 278,110 292,165 306,95 318,140 352,140"
        fill="none"
        stroke={accent}
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect x={252} y={76} width={56} height={6} rx={3} fill="rgb(148 163 214 / 0.3)" />
      <rect x={252} y={164} width={100} height={8} rx={4} fill="rgb(148 163 214 / 0.15)" />
      <rect x={252} y={164} width={68} height={8} rx={4} fill={accent} />
    </g>
  );
}

function Pharma({ accent }: { accent: string }) {
  return (
    <g>
      <Panel x={40} y={40} w={320} h={170} />
      <rect x={40} y={40} width={320} height={34} rx={10} fill="rgb(148 163 214 / 0.06)" />
      <g transform="translate(58 47)">
        <rect x={8} y={0} width={6} height={20} rx={2} fill={accent} />
        <rect x={1} y={7} width={20} height={6} rx={2} fill={accent} />
      </g>
      <rect x={90} y={52} width={80} height={9} rx={4} fill="rgb(148 163 214 / 0.4)" />
      {["C", "R", "U", "D"].map((l, i) => (
        <g key={l} transform={`translate(${244 + i * 26} 47)`}>
          <rect width={20} height={20} rx={6} fill={i === 0 ? accent : "rgb(148 163 214 / 0.1)"} />
          <text x={10} y={14} textAnchor="middle" fontSize={10} fontFamily="monospace" fill={i === 0 ? "#080a12" : "#9aa3ba"}>
            {l}
          </text>
        </g>
      ))}
      {[0, 1, 2, 3].map((row) => (
        <g key={row} transform={`translate(58 ${92 + row * 28})`}>
          <circle cx={6} cy={6} r={6} fill={row === 1 ? accent : "rgb(148 163 214 / 0.2)"} />
          <rect x={22} y={2} width={90 - row * 8} height={8} rx={4} fill="rgb(148 163 214 / 0.32)" />
          <rect x={140} y={2} width={50} height={8} rx={4} fill="rgb(148 163 214 / 0.18)" />
          <rect x={220} y={0} width={60} height={12} rx={6} fill={row === 1 ? `${accent}55` : "rgb(148 163 214 / 0.08)"} />
        </g>
      ))}
    </g>
  );
}
