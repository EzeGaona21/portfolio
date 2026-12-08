"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

type Props = HTMLMotionProps<"div"> & {
  delay?: number;
  /** Desplazamiento vertical inicial en px. */
  y?: number;
  blur?: boolean;
};

/** Animación de entrada al hacer scroll (una sola vez). Respeta prefers-reduced-motion. */
export function Reveal({ delay = 0, y = 24, blur = true, children, ...props }: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <motion.div {...props}>{children}</motion.div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, filter: blur ? "blur(8px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
