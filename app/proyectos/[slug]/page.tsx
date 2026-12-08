import { ArrowLeft, ArrowRight, CheckCircle2, CircleDashed, ExternalLink, Layers, Lightbulb, Target } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CoverBadge, getCoverKind, ProjectCover } from "@/components/sections/ProjectCover";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { getProject, projects } from "@/data/projects";
import { hasValue } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Proyecto no encontrado" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/proyectos/${project.slug}`,
      type: "article",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: project.title }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const hasDemo = hasValue(project.links.demo);
  const hasGithub = hasValue(project.links.github);
  const coverKind = getCoverKind(project);

  return (
    <>
      <Navbar />
      <main id="contenido" className="pb-16 pt-28 sm:pt-32">
        <Container>
          <Reveal y={12}>
            <Link
              href="/#proyectos"
              className="group inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
            >
              <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
              Volver a proyectos
            </Link>
          </Reveal>

          {/* Encabezado */}
          <header className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-end">
            <div>
              <Reveal delay={0.05}>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan/90">
                  <span className="text-fg-subtle">0{index + 1} · </span>
                  {project.category}
                </p>
                {project.status && (
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs font-medium text-amber-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-300" aria-hidden />
                    {project.status}
                  </p>
                )}
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-4 text-4xl font-semibold leading-[1.05] text-fg sm:text-5xl">{project.title}</h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 text-lg leading-relaxed text-fg-muted">{project.summary}</p>
              </Reveal>
              {(hasDemo || hasGithub) && (
                <Reveal delay={0.2} className="mt-8 flex flex-col gap-3 sm:flex-row">
                  {hasDemo && (
                    <ButtonLink href={project.links.demo} external>
                      Ver demo en vivo <ExternalLink size={16} />
                    </ButtonLink>
                  )}
                  {hasGithub && (
                    <ButtonLink href={project.links.github} external variant="secondary">
                      <GithubIcon size={16} /> Ver código
                    </ButtonLink>
                  )}
                </Reveal>
              )}
            </div>

            <Reveal delay={0.15} y={30}>
              <figure className="glass overflow-hidden rounded-3xl p-1.5">
                <ProjectCover
                  project={project}
                  priority
                  showBadge={false}
                  className="aspect-video w-full rounded-[1.25rem]"
                />
                {coverKind === "concept" && (
                  <figcaption className="flex flex-col gap-2 px-3 pb-2 pt-3 text-xs leading-relaxed text-fg-muted sm:flex-row sm:items-start sm:gap-3">
                    <CoverBadge kind="concept" className="shrink-0 self-start" />
                    <span>
                      Diseño ilustrativo creado para presentar el proyecto, con datos de ejemplo.{" "}
                      <strong className="font-medium text-fg">No es una captura de la aplicación.</strong>
                    </span>
                  </figcaption>
                )}
                {coverKind === "screenshot" && (
                  <figcaption className="flex items-center gap-3 px-3 pb-2 pt-3 text-xs text-fg-muted">
                    <CoverBadge kind="screenshot" />
                    {project.images[0]?.alt}
                  </figcaption>
                )}
              </figure>
            </Reveal>
          </header>

          {/* Problema / Objetivo */}
          <div className="mt-16 grid gap-5 md:grid-cols-2">
            <Reveal className="h-full">
              <InfoCard icon={<Lightbulb size={18} />} title="Problema que resuelve">
                {project.problem}
              </InfoCard>
            </Reveal>
            <Reveal delay={0.06} className="h-full">
              <InfoCard icon={<Target size={18} />} title="Objetivo">
                {project.objective}
              </InfoCard>
            </Reveal>
          </div>

          {/* Funcionalidades + Tecnologías */}
          <div className="mt-5 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <Reveal className="h-full">
              <section aria-labelledby="features-title" className="glass hairline-top h-full rounded-3xl p-6 sm:p-8">
                <h2 id="features-title" className="text-xl font-semibold text-fg">
                  {project.roadmap?.length ? "Funcionalidades implementadas" : "Funcionalidades"}
                </h2>
                <ul className="mt-6 space-y-3.5">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-fg-muted">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color: project.accent }} aria-hidden />
                      <span className="leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
            <Reveal delay={0.06} className="h-full">
              <section aria-labelledby="tech-title" className="glass hairline-top h-full rounded-3xl p-6 sm:p-8">
                <h2 id="tech-title" className="flex items-center gap-2 text-xl font-semibold text-fg">
                  <Layers size={18} className="text-cyan" aria-hidden /> Tecnologías
                </h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li key={t}>
                      <Tag className="px-3 py-1.5 text-xs text-fg">{t}</Tag>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          </div>

          {/* Próximas etapas (planificado, no implementado) */}
          {project.roadmap && project.roadmap.length > 0 && (
            <Reveal className="mt-5">
              <section
                aria-labelledby="roadmap-title"
                className="rounded-3xl border border-dashed border-line-strong p-6 sm:p-8"
              >
                <h2 id="roadmap-title" className="flex items-center gap-2 text-xl font-semibold text-fg">
                  <CircleDashed size={18} className="text-amber-300" aria-hidden /> Próximas etapas
                </h2>
                <p className="mt-2 text-sm text-fg-subtle">Planificadas, todavía no implementadas.</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.roadmap.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-fg-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fg-subtle" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          {/* Capturas (solo si hay imágenes reales cargadas) */}
          {project.images.length > 0 && (
            <section aria-labelledby="gallery-title" className="mt-16">
              <Reveal>
                <h2 id="gallery-title" className="flex flex-wrap items-center gap-3 text-2xl font-semibold text-fg">
                  Capturas reales
                  <CoverBadge kind="screenshot" />
                </h2>
              </Reveal>
              <ul className="mt-6 grid gap-5 md:grid-cols-2">
                {project.images.map((img, i) => (
                  <li key={img.src}>
                    <Reveal delay={0.05 * (i % 2)}>
                      <figure className="glass overflow-hidden rounded-3xl p-1.5">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          sizes="(min-width: 768px) 560px, 100vw"
                          className="h-auto w-full rounded-[1.25rem]"
                        />
                        <figcaption className="px-3 py-2.5 text-xs text-fg-subtle">{img.alt}</figcaption>
                      </figure>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Siguiente proyecto */}
          {next && next.slug !== project.slug && (
            <Reveal className="mt-20">
              <Link
                href={`/proyectos/${next.slug}`}
                className="group glass flex items-center justify-between gap-6 rounded-3xl p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong sm:p-8"
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">Siguiente proyecto</p>
                  <p className="mt-2 truncate font-display text-2xl font-semibold text-fg sm:text-3xl">{next.title}</p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition-colors group-hover:border-cyan group-hover:text-cyan">
                  <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <section className="glass hairline-top h-full rounded-3xl p-6 sm:p-8">
      <h2 className="flex items-center gap-3 text-xl font-semibold text-fg">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-electric/25 to-violet/20 text-fg">
          {icon}
        </span>
        {title}
      </h2>
      <p className="mt-5 leading-relaxed text-fg-muted">{children}</p>
    </section>
  );
}
