import { MiniMockup } from "@/components/mockups/MiniMockups";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { TiltCard } from "@/components/ui/TiltCard";
import { otherProjects } from "@/data/projects";
import { hasValue, hexToRgbChannels } from "@/lib/utils";

/** Grilla compacta con proyectos secundarios (datos del CV). */
export function OtherProjects() {
  if (otherProjects.length === 0) return null;

  return (
    <div className="mt-20">
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan/90">Más trabajo</p>
            <h3 className="mt-2 text-2xl font-semibold text-fg sm:text-3xl">Otros proyectos</h3>
          </div>
          <p className="max-w-md text-sm text-fg-muted">
            Proyectos de práctica y aprendizaje con Java, Spring Boot, Python, análisis de datos y automatización.
          </p>
        </div>
      </Reveal>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((p, i) => (
          <li key={p.id}>
            <Reveal delay={0.05 * (i % 3)} className="h-full">
              <TiltCard className="h-full rounded-2xl" max={5} glow={`rgb(${hexToRgbChannels(p.accent)} / 0.16)`}>
                <article className="glass flex h-full flex-col overflow-hidden rounded-2xl transition-[border-color] duration-300 group-hover:border-line-strong">
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                      <MiniMockup kind={p.visual} accent={p.accent} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-lg font-semibold text-fg">{p.title}</h4>
                      {hasValue(p.github) && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Código de ${p.title} en GitHub (se abre en una pestaña nueva)`}
                          className="relative z-20 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                        >
                          <GithubIcon size={14} />
                        </a>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.description}</p>
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-4" aria-label="Tecnologías">
                      {p.tech.map((t) => (
                        <li key={t}>
                          <Tag>{t}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
