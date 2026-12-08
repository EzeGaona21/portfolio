import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechTimeline } from "@/components/sections/TechTimeline";
import { technologies } from "@/data/skills";

export function Skills() {
  return (
    <section id="tecnologias" aria-labelledby="tecnologias-title" className="relative overflow-x-clip py-24 sm:py-32">
      {/* Iluminación ambiental */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[min(1200px,130vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(79_124_255/0.14),rgb(139_92_246/0.08)_55%,transparent)] blur-2xl"
      />
      <Container>
        <SectionHeading
          id="tecnologias-title"
          index="02"
          eyebrow="Tecnologías"
          align="center"
          title={
            <>
              Mi stack, <span className="text-gradient">en movimiento</span>.
            </>
          }
          description={`${technologies.length} tecnologías que uso en mis proyectos, agrupadas por área. Filtrá por categoría y hacé clic en cualquiera para ver dónde la apliqué.`}
        />
      </Container>

      <Reveal y={40}>
        <div className="mx-auto max-w-[1440px] px-0 sm:px-4">
          <TechTimeline />
        </div>
      </Reveal>
    </section>
  );
}
