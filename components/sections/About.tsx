import { AboutVisual } from "@/components/sections/AboutVisual";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/data/site";

export function About() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="relative py-24 sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            id="sobre-mi-title"
            index="01"
            eyebrow="Sobre mí"
            title={
              <>
                Tecnología con foco en <span className="text-gradient">problemas reales</span>.
              </>
            }
          />

          <div className="-mt-4 space-y-5 text-base leading-relaxed text-fg-muted sm:text-lg">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className={i === 0 ? "text-fg" : undefined}>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <h3 className="mb-4 mt-10 font-mono text-xs uppercase tracking-[0.22em] text-fg-subtle">
              Intereses
            </h3>
            <ul className="flex flex-wrap gap-2">
              {about.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-sm text-fg-muted transition-colors duration-300 hover:border-electric/50 hover:text-fg"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.25}>
            <h3 className="mb-4 mt-8 font-mono text-xs uppercase tracking-[0.22em] text-fg-subtle">Idiomas</h3>
            <ul className="flex flex-wrap gap-2">
              {about.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-sm text-fg"
                >
                  {lang.name}
                  <span className="font-mono text-xs text-fg-subtle">{lang.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={40}>
          <AboutVisual />
        </Reveal>
      </Container>
    </section>
  );
}
