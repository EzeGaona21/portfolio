"use client";

import { useSyncExternalStore } from "react";

/**
 * Calidad de escena 3D según el dispositivo:
 * - "off":   sin WebGL, prefers-reduced-motion o hardware muy limitado → fallback CSS ligero.
 * - "low":   móvil / tablet o hardware modesto → escena simplificada.
 * - "high":  escritorio capaz → escena completa.
 * En el servidor siempre es "off" (se hidrata con el fallback y luego mejora).
 */
export type SceneQuality = "off" | "low" | "high";

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

let cachedWebGL: boolean | null = null;

function supportsWebGL(): boolean {
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const canvas = document.createElement("canvas");
    cachedWebGL = Boolean(
      canvas.getContext("webgl2") ?? canvas.getContext("webgl"),
    );
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

function computeQuality(): SceneQuality {
  if (typeof window === "undefined") return "off";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "off";

  const nav = navigator as NavigatorWithHints;
  if (nav.connection?.saveData) return "off";
  if (!supportsWebGL()) return "off";

  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;
  if (cores <= 2 || memory <= 2) return "off";

  const isSmall = window.matchMedia("(max-width: 1023px)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (isSmall || coarse || cores <= 4 || memory <= 4) return "low";
  return "high";
}

function subscribe(onChange: () => void) {
  const queries = [
    window.matchMedia("(prefers-reduced-motion: reduce)"),
    window.matchMedia("(max-width: 1023px)"),
  ];
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () => queries.forEach((q) => q.removeEventListener("change", onChange));
}

export function useSceneQuality(): SceneQuality {
  return useSyncExternalStore(subscribe, computeQuality, () => "off");
}
