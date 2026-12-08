import type { ComponentType, ReactNode, SVGProps } from "react";

/**
 * Primitivas para los mockups conceptuales (SVG 1200×675, 16:9).
 * Todo mockup incluye la marca de agua "MOCKUP CONCEPTUAL · DATOS DE EJEMPLO",
 * para que nunca se confunda con una captura real aunque se comparta recortado.
 */
export const MOCKUP_W = 1200;
export const MOCKUP_H = 675;

export function MockupSvg({
  label,
  children,
  watermarkTone = "dark",
}: {
  label: string;
  children: ReactNode;
  watermarkTone?: "dark" | "light";
}) {
  return (
    <svg
      viewBox={`0 0 ${MOCKUP_W} ${MOCKUP_H}`}
      role="img"
      aria-label={`${label}. Mockup conceptual con datos de ejemplo, no es una captura real.`}
      className="h-full w-full"
      style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}
      preserveAspectRatio="xMidYMid slice"
    >
      <title>{`${label} — mockup conceptual`}</title>
      {children}
      <Watermark tone={watermarkTone} />
    </svg>
  );
}

function Watermark({ tone }: { tone: "dark" | "light" }) {
  const w = 348;
  const x = MOCKUP_W - w - 14;
  const y = MOCKUP_H - 34;
  return (
    <g aria-hidden>
      <rect
        x={x}
        y={y}
        width={w}
        height={22}
        rx={11}
        fill={tone === "dark" ? "rgb(8 10 18 / 0.82)" : "rgb(255 255 255 / 0.9)"}
        stroke={tone === "dark" ? "rgb(148 163 214 / 0.35)" : "rgb(15 23 42 / 0.2)"}
      />
      <text
        x={x + w / 2}
        y={y + 15}
        textAnchor="middle"
        fontSize={11}
        letterSpacing={1.6}
        fontFamily="var(--font-geist-mono), ui-monospace, monospace"
        fill={tone === "dark" ? "#c7d2fe" : "#334155"}
      >
        MOCKUP CONCEPTUAL · DATOS DE EJEMPLO
      </text>
    </g>
  );
}

type TextProps = Omit<SVGProps<SVGTextElement>, "fontSize" | "fontWeight"> & {
  size?: number;
  weight?: number;
  mono?: boolean;
};

export function T({ size = 14, weight = 400, mono, children, ...props }: TextProps) {
  return (
    <text
      fontSize={size}
      fontWeight={weight}
      fontFamily={mono ? "var(--font-geist-mono), ui-monospace, monospace" : undefined}
      {...props}
    >
      {children}
    </text>
  );
}

type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number | string }>;

/** Ícono de lucide posicionado dentro del mockup (SVG anidado). */
export function Icon({
  as: Cmp,
  x,
  y,
  size = 18,
  color = "currentColor",
  strokeWidth = 2,
}: {
  as: IconComponent;
  x: number;
  y: number;
  size?: number;
  color?: string;
  strokeWidth?: number;
}) {
  return <Cmp x={x} y={y} width={size} height={size} color={color} strokeWidth={strokeWidth} aria-hidden />;
}

/** Convierte una serie de valores en puntos dentro de un rectángulo. */
export function seriesPoints(values: number[], x: number, y: number, w: number, h: number, max: number) {
  const step = w / (values.length - 1);
  return values.map((v, i) => [x + i * step, y + h - (v / max) * h] as const);
}

/** Arco (en grados, 0 = arriba, sentido horario). */
export function arcPath(cx: number, cy: number, r: number, start: number, end: number) {
  const rad = (d: number) => ((d - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(rad(start));
  const y1 = cy + r * Math.sin(rad(start));
  const x2 = cx + r * Math.cos(rad(end));
  const y2 = cy + r * Math.sin(rad(end));
  const large = end - start > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}
