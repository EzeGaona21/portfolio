import { OtherProjects } from "@/components/sections/OtherProjects";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="relative py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="proyectos-title"
          index="03"
          eyebrow="Proyectos"
          title={
            <>
              Proyectos <span className="text-gradient">destacados</span>.
            </>
          }
          description="Aplicaciones y sistemas que desarrollé: datos, inteligencia artificial, mobile y gestión. Entrá a cada uno para ver el problema que resuelve, sus funcionalidades y enlaces."
        />

        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Reveal delay={0.08 * (i % 2)} y={40} className="h-full">
                <ProjectCard project={project} index={i} />
              </Reveal>
            </li>
          ))}
        </ul>

        <OtherProjects />
      </Container>
    </section>
  );
}
