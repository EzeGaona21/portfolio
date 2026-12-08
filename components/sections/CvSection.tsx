import { Download, Eye, FileText } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { site } from "@/data/site";
import { hasValue } from "@/lib/utils";

/** Apartado para descargar o ver el currículum en PDF. */
export function CvSection() {
  if (!hasValue(site.cv.href)) return null;

  return (
    <section id="cv" aria-labelledby="cv-title" className="relative py-16 sm:py-24">
      <Container>
        <Reveal y={30}>
          <div className="glass hairline-top relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-electric/15 blur-3xl"
            />

            <div className="relative grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
              {/* Vista previa del documento */}
              <TiltCard className="mx-auto w-44 rounded-2xl sm:w-52" max={10}>
                <div
                  aria-hidden
                  className="relative aspect-[1/1.414] rounded-2xl bg-[#f8fafc] p-4 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] [transform:translateZ(20px)]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-1 space-y-1.5 pt-1">
                      <div className="h-2.5 w-full rounded bg-slate-800" />
                      <div className="h-1.5 w-4/5 rounded bg-slate-400" />
                      <div className="h-1.5 w-3/5 rounded bg-slate-300" />
                    </div>
                    <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-sm border border-slate-300">
                      <Image src={site.photo.src} alt="" fill sizes="44px" className="object-cover object-top" />
                    </div>
                  </div>
                  {[0, 1, 2].map((block) => (
                    <div key={block} className="mt-4 space-y-1.5">
                      <div className="h-1.5 w-2/5 rounded bg-slate-700" />
                      <div className="h-px w-full bg-slate-300" />
                      <div className="h-1 w-full rounded bg-slate-300" />
                      <div className="h-1 w-11/12 rounded bg-slate-300" />
                      <div className="h-1 w-4/5 rounded bg-slate-300" />
                    </div>
                  ))}
                  <span className="absolute -right-3 -top-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric to-violet text-white shadow-lg">
                    <FileText size={18} />
                  </span>
                </div>
              </TiltCard>

              <div className="text-center md:text-left">
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan/90">Currículum vitae</p>
                <h2 id="cv-title" className="text-3xl font-semibold leading-tight text-fg sm:text-4xl">
                  Mi CV, <span className="text-gradient">listo para descargar</span>.
                </h2>
                <p className="mx-auto mt-4 max-w-xl leading-relaxed text-fg-muted md:mx-0">
                  Formación, experiencia, cursos y proyectos en un PDF de dos páginas, ideal para procesos de selección.
                </p>
                <p className="mt-3 font-mono text-xs text-fg-subtle">PDF · Actualizado {site.cv.updated}</p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
                  <ButtonLink href={site.cv.href} external download={site.cv.fileName}>
                    <Download size={17} /> Descargar CV
                  </ButtonLink>
                  <ButtonLink
                    href={site.cv.href}
                    external
                    variant="secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Eye size={17} /> Ver online
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
