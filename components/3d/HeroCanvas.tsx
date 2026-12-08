"use client";

import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { CoreObject } from "@/components/3d/CoreObject";

type Props = {
  quality: "low" | "high";
  active: boolean;
  onReady?: () => void;
};

/**
 * Canvas WebGL del Hero. Se carga de forma diferida (next/dynamic, sin SSR)
 * y se pausa cuando el Hero sale del viewport (frameloop "never").
 */
export default function HeroCanvas({ quality, active, onReady }: Props) {
  const maxDpr = quality === "high" ? 1.75 : 1.25;
  const [dpr, setDpr] = useState(maxDpr);

  return (
    <Canvas
      dpr={[1, dpr]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      onCreated={() => requestAnimationFrame(() => onReady?.())}
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(maxDpr)}
        flipflops={3}
      >
        <AdaptiveDpr pixelated={false} />
        <CoreObject quality={quality} />
      </PerformanceMonitor>
    </Canvas>
  );
}
