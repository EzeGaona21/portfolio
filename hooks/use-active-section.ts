"use client";

import { useEffect, useState } from "react";

/**
 * Devuelve el id de la sección visible más cercana a la franja de referencia del viewport.
 * Usa IntersectionObserver (sin listeners de scroll costosos).
 */
export function useActiveSection(ids: readonly string[], enabled = true) {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    if (!enabled) return;
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        if (visible.size === 0) return;
        let best = "";
        let bestDistance = Infinity;
        for (const [id, top] of visible) {
          const distance = Math.abs(top);
          if (distance < bestDistance) {
            bestDistance = distance;
            best = id;
          }
        }
        if (best) setActive(best);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, enabled]);

  return active;
}
