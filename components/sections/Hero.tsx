"use client";

import { ArrowDown, ArrowRight, Download, MapPin, Send } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { HeroVisual } from "@/components/3d/HeroVisual";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;
const focusAreas = ["Software", "Datos", "IA", "Automatización"];

function AnimatedWords({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "110%", rotate: 4 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1, delay: delay + i * 0.09, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function FadeIn({ delay, children, className }: { delay: number; children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.88]);

  return (
    <section
      ref={ref}
      id="inicio"
      aria-label="Presentación"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-[max(38svh,17rem)] lg:items-center lg:pb-20 lg:pt-24"
    >
      {/* Objeto 3D: arriba del texto en móvil/tablet, columna derecha en desktop */}
      <motion.div
        style={{ y: visualY, scale: visualScale }}
        className="pointer-events-none absolute inset-x-0 top-14 h-[max(40svh,18rem)] opacity-90 lg:inset-y-0 lg:left-auto lg:right-[-4%] lg:top-0 lg:h-full lg:w-[58%] lg:opacity-100"
      >
        <HeroVisual />
      </motion.div>

      <Container className="relative">
        <motion.div style={{ y: contentY, opacity: contentOpacity }} className="max-w-2xl">
          <FadeIn delay={0.1}>
            <p className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2.5 pr-4 text-xs text-fg-muted sm:text-sm">
              <span className="relative flex h-2.5 w-2.5">
                {site.availability.open && (
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-success" />
                )}
                <span
                  className={cn(
                    "relative inline-flex h-2.5 w-2.5 rounded-full",
                    site.availability.open ? "bg-success" : "bg-fg-subtle",
                  )}
                />
              </span>
              {site.availability.label}
            </p>
          </FadeIn>

          <h1 className="mt-7">
            <FadeIn delay={0.2}>
              <span className="block font-mono text-sm uppercase tracking-[0.3em] text-cyan/90 sm:text-base">
                {site.name}
              </span>
            </FadeIn>
            <AnimatedWords
              text={site.role}
              delay={0.3}
              className="text-gradient-loop mt-4 block animate-shimmer text-[clamp(2.75rem,9vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.035em]"
            />
          </h1>

          <FadeIn delay={0.65}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg-muted sm:text-xl">{site.tagline}</p>
          </FadeIn>

          <FadeIn delay={0.75} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-fg-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-cyan" aria-hidden />
              {site.location.short}
            </span>
            <span aria-hidden className="hidden h-4 w-px bg-line-strong sm:block" />
            <ul className="flex flex-wrap gap-2" aria-label="Áreas de enfoque">
              {focusAreas.map((f) => (
                <li key={f} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-fg-subtle">
                  {f}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.88} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#proyectos">
              Explorar proyectos
              <ArrowRight size={17} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
            </ButtonLink>
            <ButtonLink href="#contacto" variant="secondary">
              Contactarme
              <Send size={16} />
            </ButtonLink>
            {site.cv.href && (
              <ButtonLink href={site.cv.href} external download={site.cv.fileName} variant="ghost" className="sm:px-3">
                <Download size={16} />
                Descargar CV
              </ButtonLink>
            )}
          </FadeIn>
        </motion.div>
      </Container>

      <motion.a
        href="#sobre-mi"
        aria-label="Ir a la sección Sobre mí"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-fg-subtle transition-colors hover:text-fg sm:flex"
      >
        Scroll
        <span className="grid h-9 w-6 place-items-start justify-center rounded-full border border-line-strong pt-1.5">
          <ArrowDown size={12} className="motion-safe:animate-bounce" />
        </span>
      </motion.a>
    </section>
  );
}
