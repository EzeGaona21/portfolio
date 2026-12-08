import { CalendarDays, ChevronDown, MapPin, Search, Star, Trophy } from "lucide-react";
import { Icon, MockupSvg, T } from "@/components/mockups/MockupPrimitives";

/**
 * Mockup conceptual — CanchaHub (búsqueda de canchas y armado de partidos).
 * Identidad: noche de estadio en azul eléctrico + violeta, canchas isométricas 3D.
 * Solo representa funciones de la Fase 1 (buscador, filtros, canchas, partidos). Datos de ejemplo.
 */
const C = {
  bg: "#070915",
  card: "rgb(16 20 47 / 0.94)",
  line: "rgb(148 163 214 / 0.22)",
  fg: "#eef1fb",
  muted: "#8f98b8",
  subtle: "#5d6683",
  blue: "#4f7cff",
  violet: "#8b5cf6",
  teamA: "#60a5fa",
  teamB: "#c4b5fd",
};

// Proyección isométrica de la cancha de fútbol (16 × 10 unidades).
const S = 22;
const OX = 830;
const OY = 190;
const W = 16;
const H = 10;
const iso = (x: number, y: number, z = 0): [number, number] => [
  OX + (x - y) * 0.866 * S,
  OY + (x + y) * 0.5 * S - z * S,
];
// Cancha de pádel de fondo (8 × 4 unidades).
const PS = 14;
const POX = 1030;
const POY = 104;
const isoP = (x: number, y: number, z = 0): [number, number] => [
  POX + (x - y) * 0.866 * PS,
  POY + (x + y) * 0.5 * PS - z * PS,
];

const pts = (list: [number, number][]) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

const circle = (cx: number, cy: number, r: number) =>
  pts(
    Array.from({ length: 49 }, (_, i) =>
      iso(cx + r * Math.cos((i / 48) * 2 * Math.PI), cy + r * Math.sin((i / 48) * 2 * Math.PI)),
    ),
  );

const teamA: [number, number][] = [[3, 5], [5, 2.8], [5, 7.2], [7, 4], [7.2, 6.5]];
const teamB: [number, number][] = [[13, 5], [11, 2.8], [11, 7.2], [9.2, 4.3], [9.5, 6.8]];
const lights: [number, number][] = [[-0.7, -0.7], [W + 0.7, -0.7], [-0.7, H + 0.7]];
const chips: [string, number, number][] = [
  ["Fútbol 5", 60, 80],
  ["Pádel", 148, 60],
  ["Techadas", 216, 82],
  ["Con iluminación", 306, 128],
  ["Mejor puntuadas", 442, 128],
];

function Player({ at, color }: { at: [number, number]; color: string }) {
  const [bx, by] = iso(at[0], at[1], 0);
  const [hx, hy] = iso(at[0], at[1], 0.75);
  return (
    <g>
      <ellipse cx={bx} cy={by} rx="7" ry="3.5" fill="#000" opacity="0.4" />
      <line x1={bx} y1={by} x2={hx} y2={hy} stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r="6" fill={color} stroke="#fff" strokeWidth="1.5" />
    </g>
  );
}

function Goal({ x, back }: { x: number; back: number }) {
  return (
    <g>
      <polygon
        points={pts([iso(x, 4.3, 0.8), iso(x, 5.7, 0.8), iso(back, 5.7, 0), iso(back, 4.3, 0)])}
        fill="rgb(255 255 255 / 0.08)"
        stroke="rgb(255 255 255 / 0.3)"
      />
      <polyline
        points={pts([iso(x, 4.3, 0), iso(x, 4.3, 0.8), iso(x, 5.7, 0.8), iso(x, 5.7, 0)])}
        fill="none"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function SportsMockup() {
  const [ballX, ballY] = iso(10.4, 6, 0.4);
  const [shadowX, shadowY] = iso(10.4, 6, 0);
  const [centerX, centerY] = iso(8, 5);

  return (
    <MockupSvg label="CanchaHub: plataforma para encontrar canchas y armar partidos">
      <defs>
        <linearGradient id="ch-brand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.blue} />
          <stop offset="1" stopColor={C.violet} />
        </linearGradient>
        <radialGradient id="ch-glow-a" cx="0.75" cy="0.2" r="0.7">
          <stop offset="0" stopColor={C.violet} stopOpacity="0.32" />
          <stop offset="1" stopColor={C.violet} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ch-glow-b" cx="0.1" cy="1" r="0.6">
          <stop offset="0" stopColor={C.blue} stopOpacity="0.22" />
          <stop offset="1" stopColor={C.blue} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ch-light">
          <stop offset="0" stopColor="#e0e7ff" stopOpacity="0.9" />
          <stop offset="0.25" stopColor="#a5b4fc" stopOpacity="0.35" />
          <stop offset="1" stopColor="#a5b4fc" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ch-floor">
          <stop offset="0" stopColor={C.violet} stopOpacity="0.45" />
          <stop offset="1" stopColor={C.violet} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="675" fill={C.bg} />
      <rect width="1200" height="675" fill="url(#ch-glow-a)" />
      <rect width="1200" height="675" fill="url(#ch-glow-b)" />

      {/* ── Cancha de pádel (fondo) ── */}
      <polygon points={pts([isoP(0, 4), isoP(8, 4), isoP(8, 4, -0.5), isoP(0, 4, -0.5)])} fill="#1a1550" />
      <polygon points={pts([isoP(8, 0), isoP(8, 4), isoP(8, 4, -0.5), isoP(8, 0, -0.5)])} fill="#140f40" />
      <polygon points={pts([isoP(0, 0), isoP(8, 0), isoP(8, 4), isoP(0, 4)])} fill="#3a2d8f" />
      <g stroke="rgb(255 255 255 / 0.6)" strokeWidth="1" fill="none">
        <polygon points={pts([isoP(0.2, 0.2), isoP(7.8, 0.2), isoP(7.8, 3.8), isoP(0.2, 3.8)])} />
        <polyline points={pts([isoP(1.6, 0.2), isoP(1.6, 3.8)])} />
        <polyline points={pts([isoP(6.4, 0.2), isoP(6.4, 3.8)])} />
        <polyline points={pts([isoP(1.6, 2), isoP(6.4, 2)])} />
      </g>
      <polygon
        points={pts([isoP(0, 0), isoP(8, 0), isoP(8, 0, 1.5), isoP(0, 0, 1.5)])}
        fill="rgb(34 211 238 / 0.08)"
        stroke="rgb(34 211 238 / 0.4)"
      />
      <polygon
        points={pts([isoP(0, 0), isoP(0, 4), isoP(0, 4, 1.5), isoP(0, 0, 1.5)])}
        fill="rgb(34 211 238 / 0.06)"
        stroke="rgb(34 211 238 / 0.35)"
      />
      <polygon
        points={pts([isoP(4, 0), isoP(4, 4), isoP(4, 4, 0.55), isoP(4, 0, 0.55)])}
        fill="rgb(255 255 255 / 0.16)"
        stroke="rgb(255 255 255 / 0.6)"
      />

      {/* ── Cancha de fútbol ── */}
      <ellipse cx={centerX} cy={centerY + 20} rx="330" ry="160" fill="url(#ch-floor)" />
      <polygon points={pts([iso(0, H), iso(W, H), iso(W, H, -0.8), iso(0, H, -0.8)])} fill="#121a4d" />
      <polygon points={pts([iso(W, 0), iso(W, H), iso(W, H, -0.8), iso(W, 0, -0.8)])} fill="#0c1238" />
      {Array.from({ length: 8 }, (_, i) => (
        <polygon
          key={i}
          points={pts([iso(i * 2, 0), iso(i * 2 + 2, 0), iso(i * 2 + 2, H), iso(i * 2, H)])}
          fill={i % 2 ? "#1d2c78" : "#23368d"}
        />
      ))}
      <polyline
        points={pts([iso(0, H), iso(W, H), iso(W, 0)])}
        fill="none"
        stroke="rgb(139 92 246 / 0.8)"
        strokeWidth="1.5"
      />

      <g stroke="rgb(255 255 255 / 0.78)" strokeWidth="1.6" fill="none" strokeLinejoin="round">
        <polygon points={pts([iso(0.5, 0.5), iso(15.5, 0.5), iso(15.5, 9.5), iso(0.5, 9.5)])} />
        <polyline points={pts([iso(8, 0.5), iso(8, 9.5)])} />
        <polyline points={circle(8, 5, 1.6)} />
        <polyline points={pts([iso(0.5, 2.5), iso(3, 2.5), iso(3, 7.5), iso(0.5, 7.5)])} />
        <polyline points={pts([iso(15.5, 2.5), iso(13, 2.5), iso(13, 7.5), iso(15.5, 7.5)])} />
        <polyline points={pts([iso(0.5, 3.8), iso(1.4, 3.8), iso(1.4, 6.2), iso(0.5, 6.2)])} />
        <polyline points={pts([iso(15.5, 3.8), iso(14.6, 3.8), iso(14.6, 6.2), iso(15.5, 6.2)])} />
      </g>
      <circle cx={centerX} cy={centerY} r="2.5" fill="#fff" />
      <Goal x={0.5} back={-0.2} />
      <Goal x={15.5} back={16.2} />

      {teamA.map((p) => (
        <Player key={`a-${p.join("-")}`} at={p} color={C.teamA} />
      ))}
      {teamB.map((p) => (
        <Player key={`b-${p.join("-")}`} at={p} color={C.teamB} />
      ))}

      <ellipse cx={shadowX} cy={shadowY} rx="8" ry="4" fill="#000" opacity="0.45" />
      <g className="animate-float-slow">
        <circle cx={ballX} cy={ballY} r="7.5" fill="#fff" />
        <polygon
          points={pts([
            [ballX, ballY - 3.2],
            [ballX + 3, ballY - 1],
            [ballX + 1.9, ballY + 2.6],
            [ballX - 1.9, ballY + 2.6],
            [ballX - 3, ballY - 1],
          ])}
          fill="#1e1b4b"
        />
      </g>

      {/* Reflectores */}
      {lights.map(([x, y]) => {
        const [bx, by] = iso(x, y, 0);
        const [tx, ty] = iso(x, y, 4.4);
        return (
          <g key={`${x}-${y}`}>
            <line x1={bx} y1={by} x2={tx} y2={ty} stroke="#3b4270" strokeWidth="3" />
            <circle cx={tx} cy={ty} r="46" fill="url(#ch-light)" className="motion-safe:animate-pulse" />
            <rect x={tx - 9} y={ty - 5} width="18" height="10" rx="3" fill="#e0e7ff" />
          </g>
        );
      })}

      {/* ── Marca y propuesta ── */}
      <rect x="60" y="52" width="48" height="48" rx="14" fill="url(#ch-brand)" />
      <Icon as={Trophy} x={72} y={64} size={24} color="#fff" />
      <T x={122} y={86} size={30} weight={700} fill={C.fg}>CanchaHub</T>

      <T x={60} y={186} size={44} weight={700} fill={C.fg}>Encontrá tu cancha.</T>
      <T x={60} y={238} size={44} weight={700} fill={C.fg}>Armá tu partido.</T>
      <T x={60} y={290} size={44} weight={700} fill="url(#ch-brand)">Jugá.</T>
      <T x={60} y={338} size={16} fill={C.muted}>Buscá y filtrá canchas por deporte, zona, precio</T>
      <T x={60} y={360} size={16} fill={C.muted}>y comodidades. Sumate a partidos armados.</T>

      {/* Buscador */}
      <rect x="60" y="398" width="510" height="62" rx="16" fill={C.card} stroke={C.line} />
      <T x={80} y={434} size={14} weight={600} fill={C.fg}>Fútbol</T>
      <Icon as={ChevronDown} x={168} y={421} size={15} color={C.muted} />
      <line x1="196" y1="414" x2="196" y2="444" stroke={C.line} />
      <Icon as={MapPin} x={210} y={420} size={17} color={C.muted} />
      <T x={234} y={434} size={13} fill={C.muted}>Barrio o ciudad</T>
      <line x1="370" y1="414" x2="370" y2="444" stroke={C.line} />
      <Icon as={CalendarDays} x={384} y={420} size={17} color={C.muted} />
      <T x={408} y={434} size={13} fill={C.muted}>Fecha</T>
      <rect x="470" y="409" width="90" height="40" rx="12" fill="url(#ch-brand)" />
      <Icon as={Search} x={482} y={420} size={16} color="#fff" />
      <T x={504} y={434} size={13} weight={600} fill="#fff">Buscar</T>

      {chips.map(([label, x, w]) => (
        <g key={label}>
          <rect x={x} y="478" width={w} height="28" rx="14" fill="rgb(255 255 255 / 0.03)" stroke={C.line} />
          <T x={x + w / 2} y={496} size={12} fill={C.fg} textAnchor="middle">{label}</T>
        </g>
      ))}
      <T x={60} y={600} size={12} mono fill={C.subtle} letterSpacing={1.5}>
        FÚTBOL · PÁDEL · VÓLEY · BÁSQUET
      </T>

      {/* Tarjeta de cancha (flotante) */}
      <g transform="translate(588 70)">
        <g className="animate-float-slow">
          <rect width="214" height="140" rx="16" fill={C.card} stroke={C.line} />
          <rect x="14" y="14" width="62" height="22" rx="11" fill="rgb(96 165 250 / 0.16)" />
          <T x={45} y={29} size={11} weight={600} fill="#93c5fd" textAnchor="middle">Fútbol 5</T>
          <Icon as={Star} x={160} y={17} size={14} color="#fbbf24" />
          <T x={200} y={29} size={12} weight={700} fill={C.fg} textAnchor="end">4.5</T>
          <T x={14} y={58} size={14} weight={600} fill={C.fg}>Núñez Arena Deportiva</T>
          <T x={14} y={76} size={11} fill={C.muted}>Núñez · 0,8 km · Iluminada</T>
          <T x={14} y={100} size={11} fill={C.muted}>Próximo turno: Hoy 21:00</T>
          <T x={14} y={124} size={17} weight={700} fill={C.fg}>$ 18.000</T>
          <T x={92} y={124} size={11} fill={C.muted}>/hora</T>
          <rect x="130" y="104" width="70" height="28" rx="14" fill="url(#ch-brand)" />
          <T x={165} y={122} size={11} weight={600} fill="#fff" textAnchor="middle">Reservar</T>
        </g>
      </g>

      {/* Tarjeta de partido (flotante) */}
      <g transform="translate(935 466)">
        <g className="animate-float-slow" style={{ animationDelay: "-4s" }}>
          <rect width="215" height="150" rx="16" fill={C.card} stroke={C.line} />
          <rect x="14" y="14" width="62" height="22" rx="11" fill="rgb(96 165 250 / 0.16)" />
          <T x={45} y={29} size={11} weight={600} fill="#93c5fd" textAnchor="middle">Fútbol 5</T>
          <rect x="82" y="14" width="74" height="22" rx="11" fill="none" stroke={C.line} />
          <T x={119} y={29} size={11} fill={C.fg} textAnchor="middle">Intermedio</T>
          <T x={201} y={32} size={18} weight={700} fill={C.fg} textAnchor="end">7/10</T>
          <T x={14} y={62} size={14} weight={600} fill={C.fg}>Hoy · 21:00</T>
          <Icon as={MapPin} x={14} y={70} size={12} color={C.muted} />
          <T x={30} y={80} size={11} fill={C.muted}>Núñez Arena Deportiva</T>
          {Array.from({ length: 10 }, (_, i) => (
            <circle
              key={i}
              cx={24 + i * 15}
              cy={100}
              r="8"
              fill={i < 7 ? (i % 2 ? C.violet : C.blue) : "none"}
              stroke={i < 7 ? C.bg : C.subtle}
              strokeWidth="1.5"
              strokeDasharray={i < 7 ? undefined : "2 2"}
            />
          ))}
          <line x1="14" x2="201" y1="116" y2="116" stroke={C.line} strokeDasharray="3 4" />
          <T x={14} y={138} size={11} fill={C.muted}>Faltan 3 jugadores</T>
          <rect x="139" y="122" width="62" height="24" rx="12" fill="url(#ch-brand)" />
          <T x={170} y={138} size={11} weight={600} fill="#fff" textAnchor="middle">Unirme</T>
        </g>
      </g>
    </MockupSvg>
  );
}
