"use client";

import { Award, BookOpen, Briefcase, ExternalLink, GraduationCap } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import type { EducationItem } from "@/data/education";
import { cn, hasValue } from "@/lib/utils";

export function EducationTimeline({ items }: { items: EducationItem[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <ol ref={ref} className="relative ml-3 sm:ml-5">
      {/* Línea base + línea de progreso */}
      <span aria-hidden className="absolute bottom-2 left-0 top-2 w-px bg-line" />
      <motion.span
        aria-hidden
        style={{ scaleY: reduce ? 1 : scaleY }}
        className="absolute bottom-2 left-0 top-2 w-px origin-top bg-gradient-to-b from-electric via-violet to-cyan"
      />

      {items.map((item, i) => {
        const isDegree = item.kind === "degree";
        const isWork = item.kind === "work";
        const Icon = isDegree ? GraduationCap : isWork ? Briefcase : BookOpen;
        const kindLabel = isDegree ? "Formación académica" : isWork ? "Experiencia laboral" : "Curso";
        return (
          <li key={item.id} className={cn("relative pl-9 sm:pl-12", i < items.length - 1 && "pb-8 sm:pb-10")}>
            <span
              aria-hidden
              className={cn(
                "absolute -left-[11px] top-5 grid h-[22px] w-[22px] place-items-center rounded-full border bg-ink",
                isDegree ? "border-electric shadow-[0_0_20px_rgb(79_124_255/0.7)]" : "border-line-strong",
              )}
            >
              <span className={cn("h-2 w-2 rounded-full", isDegree ? "bg-electric" : "bg-fg-subtle")} />
            </span>

            <Reveal delay={0.05 * i} y={20}>
              <article
                className={cn(
                  "glass rounded-2xl p-5 transition-colors duration-300 hover:border-line-strong sm:p-6",
                  isDegree && "hairline-top",
                )}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-fg-subtle">
                    <Icon size={13} aria-hidden />
                    {kindLabel}
                  </span>
                  {item.status && (
                    <span className="rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 text-[0.7rem] font-medium text-success">
                      {item.status}
                    </span>
                  )}
                  {item.period && <span className="font-mono text-xs text-fg-subtle">· {item.period}</span>}
                </div>

                <h3 className={cn("mt-3 font-semibold leading-snug text-fg", isDegree ? "text-xl sm:text-2xl" : "text-lg")}>
                  {item.title}
                </h3>
                {item.institution && <p className="mt-1 text-sm text-cyan/90">{item.institution}</p>}
                {item.description && <p className="mt-3 text-sm leading-relaxed text-fg-muted">{item.description}</p>}
                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-muted">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                {hasValue(item.credentialUrl) && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-cyan"
                  >
                    <Award size={15} />
                    Ver credencial
                    <ExternalLink size={13} />
                  </a>
                )}
              </article>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
