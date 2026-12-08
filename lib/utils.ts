type ClassValue = string | number | false | null | undefined;

/** Une clases condicionales sin dependencias externas. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

/** true si el string tiene contenido útil (para ocultar enlaces vacíos). */
export function hasValue(value: string | undefined | null): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/** Convierte un hex (#rrggbb) en "r g b" para usar con rgb(... / alpha). */
export function hexToRgbChannels(hex: string): string {
  const clean = hex.replace("#", "");
  const n = parseInt(clean.length === 3 ? clean.replace(/./g, "$&$&") : clean, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

/** Generador pseudoaleatorio determinístico (mulberry32). */
export function seededRandom(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
