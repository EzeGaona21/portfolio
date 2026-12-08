"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useSceneQuality } from "@/hooks/use-scene-quality";

const HeroCanvas = dynamic(() => import("@/components/3d/HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

/**
 * Decide qué mostrar en el Hero:
 * - Fallback CSS en SSR, reduced-motion, sin WebGL o hardware limitado.
 * - Canvas 3D (carga diferida) en el resto, pausado fuera de pantalla.
 * El fallback se mantiene visible hasta que el canvas dibuja su primer frame.
 */
export function HeroVisual() {
  const quality = useSceneQuality();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const [ready, setReady] = useState(false);
  const show3D = quality !== "off";

  return (
    <div ref={ref} className="relative h-full w-full" aria-hidden>
      <AnimatePresence>
        {(!show3D || !ready) && (
          <motion.div
            key="fallback"
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <SceneFallback />
          </motion.div>
        )}
      </AnimatePresence>

      {show3D && (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroCanvas quality={quality} active={inView} onReady={() => setReady(true)} />
        </motion.div>
      )}
    </div>
  );
}
