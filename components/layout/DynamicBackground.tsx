"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect } from "react";

/**
 * Fondo global sutil: grilla con máscara, auroras de color que respiran
 * lentamente, grano y un foco de luz que sigue al cursor (solo con mouse).
 * Todo con CSS/transform → costo de GPU mínimo.
 */
export function DynamicBackground() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 80, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 80, damping: 20, mass: 0.6 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}px ${sy}px, rgb(79 124 255 / 0.07), transparent 60%)`;

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, y]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      {/* Auroras */}
      <div className="absolute -left-[20%] -top-[25%] h-[70vh] w-[70vw] rounded-full bg-electric/[0.13] blur-[120px] motion-safe:animate-[float-slow_18s_ease-in-out_infinite]" />
      <div className="absolute -right-[15%] top-[10%] h-[60vh] w-[50vw] rounded-full bg-violet/[0.11] blur-[130px] motion-safe:animate-[float-slow_22s_ease-in-out_infinite_reverse]" />
      <div className="absolute bottom-[-30%] left-[25%] h-[60vh] w-[60vw] rounded-full bg-cyan/[0.06] blur-[140px]" />

      {/* Grilla */}
      <div className="bg-grid mask-radial absolute inset-0 opacity-60" />

      {/* Foco que sigue al cursor */}
      <motion.div className="absolute inset-0" style={{ background: spotlight }} />

      {/* Grano */}
      <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />

      {/* Viñeta */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(8_10_18/0.85)_100%)]" />
    </div>
  );
}
