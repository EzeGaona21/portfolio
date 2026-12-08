import { Bot, Database, Layout, Server, Wrench, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { skillCategories, type SkillCategoryIcon } from "@/data/skills";

const icons: Record<SkillCategoryIcon, LucideIcon> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  ai: Bot,
  tools: Wrench,
};

const accents: Record<SkillCategoryIcon, string> = {
  frontend: "from-electric/25 to-electric/5 text-electric",
  backend: "from-violet/25 to-violet/5 text-violet",
  database: "from-cyan/25 to-cyan/5 text-cyan",
  ai: "from-fuchsia-400/25 to-fuchsia-400/5 text-fuchsia-300",
  tools: "from-sky-300/20 to-sky-300/5 text-sky-300",
};

export function Skills() {
  return (
    <section id="tecnologias" aria-labelledby="tecnologias-title" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="tecnologias-title"
          index="02"
          eyebrow="Tecnologías"
          title={
            <>
              Herramientas que <span className="text-gradient">uso en mis proyectos</span>.
            </>
          }
          description="Agrupadas por área. Cada tecnología indica en qué proyecto o formación la utilicé."
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => {
            const Icon = icons[cat.icon];
            return (
              <li key={cat.id} className={i === 0 ? "lg:row-span-1" : undefined}>
                <Reveal delay={0.06 * i} className="h-full">
                  <TiltCard className="h-full rounded-2xl" max={5}>
                    <article className="glass hairline-top flex h-full flex-col rounded-2xl p-6">
                      <header className="flex items-center gap-3">
                        <span
                          className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${accents[cat.icon]}`}
                        >
                          <Icon size={19} aria-hidden />
                        </span>
                        <div>
                          <h3 className="text-base font-semibold text-fg">{cat.title}</h3>
                          <p className="text-xs text-fg-subtle">{cat.description}</p>
                        </div>
                      </header>

                      <ul className="mt-6 space-y-2.5">
                        {cat.skills.map((skill) => (
                          <li
                            key={skill.name}
                            className="flex items-start justify-between gap-3 rounded-xl border border-line/70 bg-white/[0.02] px-3.5 py-2.5 transition-colors duration-300 hover:border-line-strong hover:bg-white/[0.04]"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-fg">{skill.name}</p>
                              {skill.usedIn && skill.usedIn.length > 0 && (
                                <p className="mt-0.5 truncate text-xs text-fg-subtle" title={skill.usedIn.join(", ")}>
                                  {skill.usedIn.join(" · ")}
                                </p>
                              )}
                            </div>
                            {skill.level && (
                              <span className="shrink-0 rounded-full border border-line px-2 py-0.5 font-mono text-[0.65rem] text-fg-muted">
                                {skill.level}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </TiltCard>
                </Reveal>
              </li>
            );
          })}

          <li>
            <Reveal delay={0.32} className="h-full">
              <div className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-line-strong p-6 text-sm leading-relaxed text-fg-muted">
                <p className="font-display text-base font-medium text-fg">Siempre aprendiendo</p>
                <p className="mt-2">
                  Estoy en la etapa final de la Tecnicatura en Programación e Innovación Tecnológica, ampliando
                  conocimientos en desarrollo, datos e inteligencia artificial.
                </p>
              </div>
            </Reveal>
          </li>
        </ul>
      </Container>
    </section>
  );
}
