"use client";

import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { ComputerScene } from "@/components/3d/ComputerScene";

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
      camera={{ position: [0, 0.35, 8.4], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      onCreated={() => requestAnimationFrame(() => onReady?.())}
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(maxDpr)}
        flipflops={3}
      >
        <AdaptiveDpr pixelated={false} />
        <ComputerScene quality={quality} />
      </PerformanceMonitor>
    </Canvas>
  );
}
