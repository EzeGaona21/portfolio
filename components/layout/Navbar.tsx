"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { sections } from "@/data/navigation";
import { site } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const ids = sections.map((s) => s.id);

type Props = {
  /** true en la home: activa el indicador de sección y usa anclas locales. */
  home?: boolean;
};

export function Navbar({ home = false }: Props) {
  const active = useActiveSection(ids, home);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Cerrar con Escape y bloquear el scroll del body con el menú abierto.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const href = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto mt-3 flex h-14 w-[calc(100%-1.5rem)] max-w-6xl items-center justify-between rounded-full px-3 transition-[background-color,border-color,box-shadow] duration-500 sm:mt-4 sm:px-4",
          scrolled || open
            ? "glass !bg-[rgb(10_13_24/0.78)] shadow-[0_10px_40px_-15px_rgb(0_0_0/0.8)]"
            : "border border-transparent",
        )}
      >
        <Link
          href={home ? "#inicio" : "/"}
          className="group flex items-center gap-2.5 rounded-full pr-2"
          onClick={() => setOpen(false)}
        >
          <span aria-hidden className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-electric via-violet to-cyan font-display text-sm font-bold text-white shadow-[0_0_24px_-6px_rgb(79_124_255/0.9)]">
            EG
          </span>
          <span className="sr-only font-display text-sm font-semibold tracking-tight text-fg sm:not-sr-only">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {sections.map((s) => {
              const isActive = home && active === s.id;
              return (
                <li key={s.id}>
                  <Link
                    href={href(s.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative isolate block rounded-full px-3.5 py-2 text-sm transition-colors duration-300",
                      isActive ? "text-fg" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full border border-line-strong bg-white/[0.06]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {s.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={href("contacto")}
            className="hidden h-9 items-center rounded-full bg-gradient-to-r from-electric to-violet px-4 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
          >
            Contactarme
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-fg transition-colors hover:bg-white/[0.06] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass !bg-[rgb(10_13_24/0.92)] mx-auto mt-2 w-[calc(100%-1.5rem)] max-w-6xl rounded-3xl p-3 lg:hidden"
          >
            <nav aria-label="Menú móvil">
              <ul className="flex flex-col">
                {sections.map((s, i) => {
                  const isActive = home && active === s.id;
                  return (
                    <motion.li
                      key={s.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i, duration: 0.3 }}
                    >
                      <Link
                        href={href(s.id)}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-4 py-3.5 text-base transition-colors",
                          isActive
                            ? "bg-white/[0.06] text-fg"
                            : "text-fg-muted hover:bg-white/[0.04] hover:text-fg",
                        )}
                      >
                        {s.label}
                        <span className="font-mono text-xs text-fg-subtle">0{i + 1}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
