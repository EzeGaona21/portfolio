import { ArrowUpRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { CoverBadge, getCoverKind, ProjectCover } from "@/components/sections/ProjectCover";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Tag } from "@/components/ui/Tag";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Project } from "@/data/projects";
import { hasValue, hexToRgbChannels } from "@/lib/utils";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const href = `/proyectos/${project.slug}`;
  const glow = `rgb(${hexToRgbChannels(project.accent)} / 0.16)`;
  const coverKind = getCoverKind(project);

  return (
    <TiltCard className="h-full rounded-3xl" glow={glow} max={5}>
      <article className="glass relative flex h-full flex-col overflow-hidden rounded-3xl transition-[border-color,box-shadow] duration-500 group-hover:border-line-strong group-hover:shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]">
        <ProjectCover project={project} showBadge={false} className="aspect-[16/9] w-full" />

        <div className="flex flex-1 flex-col p-6 [transform:translateZ(30px)]">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-cyan/80">{project.category}</p>
            <span className="font-mono text-xs text-fg-subtle">0{index + 1}</span>
          </div>
          {coverKind !== "illustration" && <CoverBadge kind={coverKind} className="mt-3 self-start" />}

          <h3 className="mt-3 text-xl font-semibold leading-snug text-fg">
            {/* Enlace extendido: toda la tarjeta es clickeable */}
            <Link href={href} className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none">
              {project.title}
            </Link>
          </h3>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-fg-muted">{project.summary}</p>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologías">
            {project.tech.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors group-hover:text-cyan">
              Ver detalles
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>

            <div className="relative z-20 ml-auto flex gap-2">
              {hasValue(project.links.demo) && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-xs font-medium text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                  aria-label={`Ver demo de ${project.title} (se abre en una pestaña nueva)`}
                >
                  <ExternalLink size={14} />
                  Demo
                </a>
              )}
              {hasValue(project.links.github) && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-xs font-medium text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                  aria-label={`Ver código de ${project.title} en GitHub (se abre en una pestaña nueva)`}
                >
                  <GithubIcon size={14} />
                  Código
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
