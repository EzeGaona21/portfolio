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
import { useRef, type PointerEvent } from "react";
import { education } from "@/data/education";
import { site } from "@/data/site";

const degree = education.find((e) => e.kind === "degree");

/** Composición de tarjetas flotantes con profundidad, parallax de scroll e inclinación por puntero. */
export function AboutVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const yBack = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);
  const yMid = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [90, -90]);
  const yFront = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [140, -140]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 16 });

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
      className="relative mx-auto h-[440px] w-full max-w-md [perspective:1400px] sm:h-[480px]"
      aria-hidden
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full"
      >
        {/* Halo */}
        <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgb(139_92_246/0.25),transparent_65%)] blur-2xl" />

        {/* Tarjeta trasera: código */}
        <motion.div
          style={{ y: yBack, translateZ: -40 }}
          className="glass absolute left-0 top-4 w-[88%] rounded-2xl p-5 font-mono text-[0.72rem] leading-relaxed shadow-2xl sm:text-xs"
        >
          <div className="mb-3 flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
          </div>
          <p>
            <span className="text-violet">const</span> <span className="text-cyan">developer</span> = {"{"}
          </p>
          <p className="pl-4">
            nombre: <span className="text-[#a5e3b5]">&quot;{site.name}&quot;</span>,
          </p>
          <p className="pl-4">
            rol: <span className="text-[#a5e3b5]">&quot;{site.role}&quot;</span>,
          </p>
          <p className="pl-4">
            base: <span className="text-[#a5e3b5]">&quot;{site.location.short}&quot;</span>,
          </p>
          <p className="pl-4">
            foco: [<span className="text-[#a5e3b5]">&quot;datos&quot;</span>, <span className="text-[#a5e3b5]">&quot;IA&quot;</span>,{" "}
            <span className="text-[#a5e3b5]">&quot;automatización&quot;</span>],
          </p>
          <p className="pl-4">
            aprendiendo: <span className="text-electric">true</span>,
          </p>
          <p>{"};"}</p>
        </motion.div>

        {/* Tarjeta media: formación */}
        {degree && (
          <motion.div
            style={{ y: yMid, translateZ: 30 }}
            className="glass absolute right-0 top-[48%] w-[70%] rounded-2xl p-4 shadow-2xl"
          >
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-electric/30 to-violet/30 text-fg">
                <GraduationCap size={18} />
              </span>
              <div>
                <p className="text-sm font-medium leading-snug text-fg">{degree.title}</p>
                <p className="mt-1 text-xs text-fg-muted">
                  {degree.institution}
                  {degree.status ? ` · ${degree.status}` : ""}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tarjeta frontal: ubicación */}
        <motion.div
          style={{ y: yFront, translateZ: 80 }}
          className="glass absolute bottom-6 left-[6%] flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-cyan/15 text-cyan">
            <MapPin size={16} />
          </span>
          <div>
            <p className="text-sm font-medium text-fg">{site.location.city}</p>
            <p className="text-xs text-fg-muted">
              {site.location.region}, {site.location.country}
            </p>
          </div>
        </motion.div>

        {/* Chip flotante */}
        <motion.div
          style={{ y: yMid, translateZ: 110 }}
          className="absolute right-[8%] top-[18%] flex items-center gap-1.5 rounded-full border border-violet/40 bg-violet/15 px-3 py-1.5 text-xs text-fg backdrop-blur-md"
        >
          <Sparkles size={13} className="text-violet" />
          IA aplicada
        </motion.div>
      </motion.div>
    </div>
  );
}
