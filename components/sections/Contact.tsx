import { ArrowUpRight, FileDown, Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/sections/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { hasValue } from "@/lib/utils";

type ContactItem = { label: string; value: string; href?: string; download?: string; icon: ReactNode };

export function Contact() {
  const items: ContactItem[] = [];
  if (hasValue(site.links.email))
    items.push({ label: "Email", value: site.links.email, href: `mailto:${site.links.email}`, icon: <Mail size={18} /> });
  if (hasValue(site.links.linkedin))
    items.push({
      label: "LinkedIn",
      value: site.links.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
      href: site.links.linkedin,
      icon: <LinkedinIcon size={18} />,
    });
  if (hasValue(site.links.github))
    items.push({
      label: "GitHub",
      value: site.links.github.replace(/^https?:\/\/(www\.)?/, ""),
      href: site.links.github,
      icon: <GithubIcon size={18} />,
    });
  if (hasValue(site.cv.href))
    items.push({
      label: "Currículum",
      value: "Descargar CV (PDF)",
      href: site.cv.href,
      download: site.cv.fileName,
      icon: <FileDown size={18} />,
    });
  items.push({ label: "Ubicación", value: site.location.full, icon: <MapPin size={18} /> });

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="relative overflow-hidden py-24 sm:py-32">
      {/* Iluminación de cierre */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[520px] w-[min(1100px,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(79_124_255/0.22),rgb(139_92_246/0.12)_55%,transparent)] blur-2xl"
      />

      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan/90">
              <span className="text-fg-subtle">05</span>
              <span aria-hidden className="h-px w-8 bg-gradient-to-r from-cyan/70 to-transparent" />
              Contacto
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 id="contacto-title" className="text-4xl font-semibold leading-[1.05] text-fg sm:text-5xl md:text-6xl">
              ¿Tenés un proyecto <span className="text-gradient">en mente</span>?
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
              Estoy abierto a nuevas oportunidades, colaboraciones y desafíos tecnológicos.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal delay={0.08} className="h-full">
            <ul className="flex h-full flex-col gap-3">
              {items.map((item) => {
                const content = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-white/[0.03] text-cyan transition-colors duration-300 group-hover:border-electric/50">
                      {item.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs uppercase tracking-[0.16em] text-fg-subtle">{item.label}</span>
                      <span className="mt-0.5 block truncate text-[0.95rem] text-fg">{item.value}</span>
                    </span>
                    {item.href && (
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                      />
                    )}
                  </>
                );
                const cls =
                  "group glass flex items-center gap-4 rounded-2xl p-4 transition-[border-color,transform] duration-300";
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className={`${cls} hover:-translate-y-0.5 hover:border-line-strong`}
                        download={item.download}
                        {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className={cls}>{content}</div>
                    )}
                  </li>
                );
              })}
              <li className="mt-auto hidden rounded-2xl border border-dashed border-line-strong p-5 text-sm leading-relaxed text-fg-muted lg:block">
                {site.availability.open ? (
                  <>
                    <span className="font-medium text-success">● </span>
                    {site.availability.label}. Respondo los mensajes del formulario directamente por email.
                  </>
                ) : (
                  "Respondo los mensajes del formulario directamente por email."
                )}
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.14}>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
