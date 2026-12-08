"use client";

import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { TechIcon, techColor } from "@/components/ui/TechIcon";
import { techCategories, technologies, type Tech, type TechCategoryId } from "@/data/skills";
import { cn } from "@/lib/utils";

type Filter = "all" | TechCategoryId;

type Layout = {
  /** Distancia entre tecnologías sobre la línea (px). */
  gap: number;
  /** Radio del arco 3D: cuanto menor, más curvatura y profundidad. */
  radius: number;
  /** Mitad del ancho visible (px). */
  half: number;
  tile: number;
  top: number;
  /** Velocidad automática (px/s). */
  speed: number;
  perspective: number;
};

type Slot = { key: string; tech: Tech; primary: boolean };

const EASE = [0.16, 1, 0.3, 1] as const;
const categoryLabel = Object.fromEntries(techCategories.map((c) => [c.id, c.label])) as Record<TechCategoryId, string>;
const filters: { id: Filter; label: string }[] = [{ id: "all", label: "Todas" }, ...techCategories];

const mod = (a: number, n: number) => ((a % n) + n) % n;

function getLayout(width: number): Layout {
  if (width < 640) {
    return { gap: 98, radius: Math.max(width * 1.1, 400), half: width / 2 + 20, tile: 62, top: 86, speed: 30, perspective: 850 };
  }
  if (width < 1024) {
    return { gap: 122, radius: Math.max(width * 0.95, 640), half: width / 2 + 40, tile: 74, top: 92, speed: 36, perspective: 1100 };
  }
  return { gap: 140, radius: Math.max(width * 0.78, 840), half: width / 2 + 60, tile: 84, top: 96, speed: 42, perspective: 1300 };
}

/** Repite la lista hasta cubrir el ancho visible, para que el loop no muestre huecos ni duplicados a la vista. */
function buildTrack(list: Tech[], layout: Layout): Slot[] {
  if (list.length === 0) return [];
  const needed = Math.ceil((layout.half * 2 + layout.gap * 3) / layout.gap);
  const reps = Math.max(1, Math.ceil(needed / list.length));
  const out: Slot[] = [];
  for (let r = 0; r < reps; r++) {
    for (const tech of list) out.push({ key: `${tech.id}-${r}`, tech, primary: r === 0 });
  }
  return out;
}

export function TechTimeline() {
  const reduce = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const inView = useInView(stageRef, { margin: "200px 0px" });

  const [width, setWidth] = useState(1200);
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);

  const layout = useMemo(() => getLayout(width), [width]);
  const list = useMemo(
    () => (filter === "all" ? technologies : technologies.filter((t) => t.category === filter)),
    [filter],
  );
  const track = useMemo(() => buildTrack(list, layout), [list, layout]);
  const selectedSlot = track.find((s) => s.key === selected) ?? null;

  // Estado leído por el loop de animación (sin provocar renders).
  const offset = useMotionValue(0);
  const speed = useRef(0);
  const hovering = useRef(false);
  const animating = useRef(false);
  const lastPainted = useRef(Number.NaN);
  const dirty = useRef(true);
  const drag = useRef({ down: false, active: false, moved: false, startX: 0, startOffset: 0 });
  const loop = useRef({ layout, count: track.length, paused: false, visible: false });

  useEffect(() => {
    loop.current = {
      layout,
      count: track.length,
      paused: !playing || selected !== null || reduce,
      visible: inView,
    };
    itemRefs.current.length = track.length;
    dirty.current = true;
  }, [layout, track.length, playing, selected, reduce, inView]);

  // Al cambiar de categoría la línea vuelve al inicio.
  useEffect(() => {
    offset.set(0);
    dirty.current = true;
  }, [filter, offset]);

  // Ancho disponible → layout responsive.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Escape cierra la tarjeta de detalle.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selected]);

  const paint = useCallback((off: number) => {
    const { layout: l, count } = loop.current;
    const length = count * l.gap;
    for (let i = 0; i < count; i++) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const s = mod(i * l.gap - off + length / 2, length) - length / 2;
      const abs = Math.abs(s);
      if (abs > l.half + l.gap) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        el.style.transform = `translate3d(${Math.sign(s) * (l.half + l.gap)}px,0,${-l.gap}px)`;
        el.dataset.center = "false";
        continue;
      }
      const theta = s / l.radius;
      const x = l.radius * Math.sin(theta);
      const z = l.radius * (Math.cos(theta) - 1);
      const emphasis = 1 + 0.16 * Math.exp(-((s / l.gap) ** 2) * 1.4);
      const opacity = Math.min(1, Math.max(0, 1 - (abs - l.half * 0.5) / (l.half * 0.5)));
      el.style.transform = `translate3d(${x.toFixed(2)}px,0,${z.toFixed(2)}px) rotateY(${(-theta * 31).toFixed(2)}deg) scale(${emphasis.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(1000 - Math.round(abs));
      el.style.pointerEvents = opacity < 0.25 ? "none" : "auto";
      el.dataset.center = abs < l.gap / 2 ? "true" : "false";
    }
    if (floorRef.current) floorRef.current.style.backgroundPositionX = `${(-off).toFixed(1)}px`;
  }, []);

  useAnimationFrame((_, delta) => {
    const state = loop.current;
    if (!state.visible || state.count === 0) return;
    const target = state.paused || hovering.current || drag.current.active ? 0 : state.layout.speed;
    speed.current += (target - speed.current) * Math.min(1, delta / 320);
    if (!animating.current && !drag.current.active && Math.abs(speed.current) > 0.05) {
      offset.set(offset.get() + (speed.current * delta) / 1000);
    }
    const off = offset.get();
    if (off === lastPainted.current && !dirty.current) return;
    lastPainted.current = off;
    dirty.current = false;
    paint(off);
  });

  const glideTo = useCallback(
    (value: number) => {
      animating.current = true;
      animate(offset, value, {
        duration: reduce ? 0.25 : 0.7,
        ease: EASE,
        onComplete: () => {
          animating.current = false;
        },
      });
    },
    [offset, reduce],
  );

  const centerOn = useCallback(
    (index: number) => {
      const { layout: l, count } = loop.current;
      const length = count * l.gap;
      const off = offset.get();
      glideTo(off + (mod(index * l.gap - off + length / 2, length) - length / 2));
    },
    [glideTo, offset],
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      const { layout: l } = loop.current;
      const off = offset.get();
      glideTo(Math.round(off / l.gap) * l.gap + dir * l.gap);
    },
    [glideTo, offset],
  );

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    drag.current = { down: true, active: false, moved: false, startX: e.clientX, startOffset: offset.get() };
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.startX;
    if (!d.active && Math.abs(dx) > 6) {
      d.active = true;
      d.moved = true;
      offset.stop();
      animating.current = false;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.active) offset.set(d.startOffset - dx);
  }

  function onPointerUp() {
    const d = drag.current;
    d.down = false;
    d.active = false;
    // El click que sigue a un arrastre se ignora.
    setTimeout(() => {
      d.moved = false;
    }, 0);
  }

  function selectSlot(slot: Slot, index: number) {
    if (drag.current.moved) return;
    setSelected((prev) => (prev === slot.key ? null : slot.key));
    centerOn(index);
  }

  const stageStyle = {
    perspective: `${layout.perspective}px`,
    perspectiveOrigin: "50% 35%",
  } as CSSProperties;

  return (
    <div>
      {/* Filtros */}
      <div
        className="mb-8 flex flex-wrap justify-center gap-2 px-5"
        role="group"
        aria-label="Filtrar tecnologías por categoría"
      >
        {filters.map((f) => {
          const active = filter === f.id;
          const count = f.id === "all" ? technologies.length : technologies.filter((t) => t.category === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(f.id);
                setSelected(null);
              }}
              className={cn(
                "relative isolate inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                active
                  ? "border-transparent text-white"
                  : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
              )}
            >
              {active && (
                <motion.span
                  layoutId="tech-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-electric/80 to-violet/80 shadow-[0_8px_30px_-10px_rgb(79_124_255/0.8)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {f.label}
              <span className={cn("font-mono text-[0.7rem]", active ? "text-white/80" : "text-fg-subtle")}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Escenario 3D */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Línea de tecnologías. Usá Tab para recorrerlas y Enter para ver detalles."
        tabIndex={-1}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative h-[290px] cursor-grab touch-pan-y select-none [overflow-x:clip] active:cursor-grabbing sm:h-[320px] lg:h-[340px]"
        style={stageStyle}
      >
        {/* Haz central holográfico */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-full w-[260px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_45%,rgb(79_124_255/0.2),rgb(139_92_246/0.08)_45%,transparent_70%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[8%] h-[84%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan/40 to-transparent"
        />

        {/* Piso en perspectiva con grilla que acompaña el movimiento */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[240px]"
          style={{
            perspective: `${layout.perspective}px`,
            perspectiveOrigin: "50% 0%",
            maskImage: "linear-gradient(90deg, transparent, #000 18%, #000 82%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 18%, #000 82%, transparent)",
          }}
        >
          <div className="absolute inset-x-[-30%] bottom-0 h-full origin-bottom" style={{ transform: "rotateX(72deg)" }}>
            <div
              ref={floorRef}
              className="h-full w-full"
              style={{
                backgroundImage: `repeating-linear-gradient(90deg, rgb(148 163 214 / 0.2) 0 1px, transparent 1px ${layout.gap / 2}px), radial-gradient(ellipse at 50% 60%, rgb(79 124 255 / 0.18), transparent 65%)`,
                maskImage: "linear-gradient(180deg, transparent, #000 30%, #000 60%, transparent)",
                WebkitMaskImage: "linear-gradient(180deg, transparent, #000 30%, #000 60%, transparent)",
              }}
            />
          </div>
        </div>

        {/* Riel luminoso */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0" style={{ top: layout.top + layout.tile / 2 }}>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-electric/70 to-transparent" />
          <div className="-mt-px h-[3px] w-full bg-gradient-to-r from-transparent via-violet/60 to-transparent blur-[3px]" />
        </div>

        {/* Tecnologías */}
        <motion.div
          key={filter}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {track.map((slot, i) => {
            const t = slot.tech;
            const color = techColor(t.icon);
            const isSelected = selected === slot.key;
            return (
              <div
                key={slot.key}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                data-center="false"
                className="group/item absolute left-1/2 will-change-transform"
                style={{ top: layout.top, width: layout.tile, marginLeft: -layout.tile / 2, opacity: 0 }}
              >
                <button
                  type="button"
                  tabIndex={slot.primary ? 0 : -1}
                  aria-hidden={slot.primary ? undefined : true}
                  aria-label={`${t.name} (${categoryLabel[t.category]}): ${t.description}`}
                  aria-expanded={isSelected}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") hovering.current = true;
                  }}
                  onPointerLeave={() => {
                    hovering.current = false;
                  }}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(":focus-visible")) centerOn(i);
                  }}
                  onClick={() => selectSlot(slot, i)}
                  className="group/btn relative flex w-full flex-col items-center rounded-2xl focus-visible:outline-none"
                >
                  {/* Tooltip */}
                  <span
                    aria-hidden
                    className="glass pointer-events-none absolute bottom-[calc(100%+14px)] left-1/2 z-10 w-48 -translate-x-1/2 translate-y-1 rounded-xl !bg-[rgb(12_15_28/0.92)] px-3 py-2 text-center opacity-0 shadow-xl transition-[opacity,transform] duration-300 group-hover/btn:translate-y-0 group-hover/btn:opacity-100 group-focus-visible/btn:translate-y-0 group-focus-visible/btn:opacity-100"
                  >
                    <span className="block text-sm font-semibold text-fg">{t.name}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-fg-muted">{t.description}</span>
                  </span>

                  <span className="relative block animate-tech-float" style={{ animationDelay: `${-(i % 7) * 0.7}s` }}>
                    {/* Brillo con el color de la marca */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute -inset-3 rounded-3xl opacity-0 blur-xl transition-opacity duration-300 group-hover/btn:opacity-60 group-data-[center=true]/item:opacity-30",
                        isSelected && "opacity-60",
                      )}
                      style={{ background: color }}
                    />
                    <span
                      className={cn(
                        "relative grid place-items-center rounded-2xl border bg-[linear-gradient(160deg,rgb(32_38_66/0.95),rgb(11_14_26/0.98))] shadow-[0_20px_40px_-18px_rgb(0_0_0/0.95)] transition-[transform,border-color] duration-300 group-hover/btn:scale-[1.18] group-hover/btn:border-white/30 group-focus-visible/btn:scale-[1.18] group-focus-visible/btn:border-cyan group-data-[center=true]/item:border-white/20",
                        isSelected ? "scale-[1.18] border-white/40" : "border-line",
                      )}
                      style={{ width: layout.tile, height: layout.tile }}
                    >
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(135deg,rgb(255_255_255/0.16),transparent_42%,transparent_70%,rgb(34_211_238/0.08))]"
                      />
                      <TechIcon id={t.icon} size={Math.round(layout.tile * 0.46)} className="relative" />
                    </span>
                  </span>

                  {/* Sombra */}
                  <span aria-hidden className="mt-2 h-2 w-[68%] rounded-[50%] bg-black/70 blur-[5px]" />

                  <span
                    className={cn(
                      "mt-1.5 whitespace-nowrap text-center text-[11px] font-medium transition-colors duration-300 sm:text-xs",
                      isSelected
                        ? "text-fg"
                        : "text-fg-muted group-hover/btn:text-fg group-data-[center=true]/item:text-fg",
                    )}
                  >
                    {t.name}
                  </span>
                </button>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Controles */}
      <div className="mt-2 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Tecnología anterior"
          className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
        >
          <ChevronLeft size={18} />
        </button>
        {!reduce && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pausar animación" : "Reanudar animación"}
            aria-pressed={!playing}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        )}
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Tecnología siguiente"
          className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Tarjeta de detalle */}
      <div className="mx-auto mt-6 min-h-[4.5rem] max-w-2xl px-5" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {selectedSlot ? (
            <motion.div
              key={selectedSlot.tech.id}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="glass hairline-top relative rounded-3xl p-5 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)] sm:p-6"
            >
              <span
                aria-hidden
                className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-line bg-surface"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Cerrar detalle"
                className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-fg-muted transition-colors hover:bg-white/[0.06] hover:text-fg"
              >
                <X size={16} />
              </button>
              <div className="flex items-start gap-4 pr-8">
                <span
                  className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-[linear-gradient(160deg,rgb(32_38_66/0.95),rgb(11_14_26/0.98))]"
                  style={{ boxShadow: `0 0 32px -6px ${techColor(selectedSlot.tech.icon)}` }}
                >
                  <TechIcon id={selectedSlot.tech.icon} size={28} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-cyan/90">
                    {categoryLabel[selectedSlot.tech.category]}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-fg">{selectedSlot.tech.name}</h3>
                  {selectedSlot.tech.level && (
                    <p className="mt-1 text-xs text-fg-muted">Nivel: {selectedSlot.tech.level}</p>
                  )}
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-fg-muted">{selectedSlot.tech.usage}</p>
              {selectedSlot.tech.usedIn.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-fg-subtle">Lo uso en</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {selectedSlot.tech.usedIn.map((p) => (
                      <li key={p} className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 text-xs text-fg">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center font-mono text-xs text-fg-subtle"
            >
              {reduce ? (
                "Usá las flechas o arrastrá para recorrer · Elegí una tecnología para ver detalles"
              ) : (
                <>
                  <span className="pointer-coarse:hidden">
                    Pasá el mouse para pausar · Hacé clic para ver detalles · Arrastrá para explorar
                  </span>
                  <span className="hidden pointer-coarse:inline">Tocá una tecnología para ver detalles · Deslizá para explorar</span>
                </>
              )}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
