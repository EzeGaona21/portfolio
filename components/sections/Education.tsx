import { EducationTimeline } from "@/components/sections/EducationTimeline";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/education";

export function Education() {
  return (
    <section id="formacion" aria-labelledby="formacion-title" className="relative py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="formacion-title"
            index="04"
            eyebrow="Formación"
            title={
              <>
                Formación y <span className="text-gradient">experiencia</span>.
              </>
            }
            description="Técnico en Programación, con cursos de datos y experiencia en atención al cliente, caja y control de stock: conocimiento del día a día de un comercio que aplico en mis proyectos."
          />
        </div>
        <EducationTimeline items={education} />
      </Container>
    </section>
  );
}
