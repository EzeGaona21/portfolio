"use client";

import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { education } from "@/data/education";
import { site } from "@/data/site";

const degree = education.find((e) => e.kind === "degree");

/** Foto de perfil con tarjetas flotantes, parallax de scroll e inclinación 3D por puntero. */
export function AboutVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const yPhoto = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30]);
  const yMid = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80]);
  const yFront = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, -120]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 16 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative mx-auto h-[480px] w-full max-w-md [perspective:1400px] sm:h-[540px]"
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative h-full w-full">
        {/* Halo */}
        <div
          aria-hidden
          className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgb(79_124_255/0.35),rgb(139_92_246/0.18)_45%,transparent_70%)] blur-2xl"
        />

        {/* Foto */}
        <motion.div
          style={{ y: yPhoto, translateZ: 0 }}
          className="absolute left-1/2 top-2 w-[72%] -translate-x-1/2 sm:w-[70%]"
        >
          <div className="rounded-[2rem] bg-gradient-to-br from-electric via-violet to-cyan p-[1.5px] shadow-[0_40px_90px_-30px_rgb(79_124_255/0.6)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-1.5px)] bg-ink-2">
              <Image
                src={site.photo.src}
                alt={site.photo.alt}
                fill
                sizes="(min-width: 1024px) 320px, 70vw"
                className="object-cover object-top"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent"
              />
            </div>
          </div>
        </motion.div>

        {/* Ubicación */}
        <motion.div
          aria-hidden
          style={{ y: yMid, translateZ: 70 }}
          className="glass absolute right-0 top-[10%] flex items-center gap-2.5 rounded-2xl !bg-[rgb(10_13_24/0.9)] px-3.5 py-2.5 shadow-2xl"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-cyan/15 text-cyan">
            <MapPin size={16} />
          </span>
          <div>
            <p className="text-sm font-medium text-fg">{site.location.city}</p>
            <p className="text-xs text-fg-muted">{site.location.country}</p>
          </div>
        </motion.div>

        {/* IA aplicada */}
        <motion.div
          aria-hidden
          style={{ y: yFront, translateZ: 110 }}
          className="absolute left-0 top-[42%] flex items-center gap-1.5 rounded-full border border-violet/40 bg-[rgb(22_16_48/0.92)] px-3 py-1.5 text-xs text-fg shadow-xl backdrop-blur-md"
        >
          <Sparkles size={13} className="text-violet" />
          Datos · IA · Automatización
        </motion.div>

        {/* Formación */}
        {degree && (
          <motion.div
            style={{ y: yFront, translateZ: 90 }}
            className="glass absolute bottom-4 right-[2%] w-[78%] rounded-2xl p-4 shadow-2xl"
          >
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-electric/30 to-violet/30 text-fg">
                <GraduationCap size={18} aria-hidden />
              </span>
              <div>
                <p className="text-sm font-medium leading-snug text-fg">{degree.title}</p>
                <p className="mt-1 text-xs text-fg-muted">
                  {degree.institution?.split("·")[0]?.trim()}
                  {degree.status ? ` · ${degree.status}` : ""}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
