import {
  BarChart3,
  Check,
  ChevronLeft,
  Cloud,
  Database,
  Dumbbell,
  House,
  ListChecks,
  Timer,
  TrendingUp,
  User,
} from "lucide-react";
import type { ReactNode } from "react";
import { arcPath, Icon, MockupSvg, T } from "@/components/mockups/MockupPrimitives";

/**
 * Mockup conceptual — GymPro (app Android: Kotlin + Firebase + SQLite).
 * Identidad: negro profundo, cian energético + violeta. Datos de ejemplo.
 */
const C = {
  bg: "#06070d",
  screen: "#0a0c16",
  card: "#141827",
  line: "rgb(148 163 214 / 0.14)",
  fg: "#eef1f8",
  muted: "#8a93ab",
  subtle: "#5d6683",
  cyan: "#22d3ee",
  violet: "#8b5cf6",
  blue: "#4f7cff",
  green: "#34d399",
};

function Phone({
  id,
  x,
  y,
  w,
  h,
  rotate,
  children,
}: {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotate: number;
  children: ReactNode;
}) {
  const sx = x + 8;
  const sy = y + 8;
  return (
    <g transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`}>
      <defs>
        <clipPath id={id}>
          <rect x={sx} y={sy} width={w - 16} height={h - 16} rx="32" />
        </clipPath>
      </defs>
      <rect x={x - 6} y={y + 10} width={w + 12} height={h} rx="44" fill="#000" opacity="0.45" filter="url(#fit-shadow)" />
      <rect x={x} y={y} width={w} height={h} rx="40" fill="#11131d" stroke="#2c3146" strokeWidth="3" />
      <rect x={sx} y={sy} width={w - 16} height={h - 16} rx="32" fill={C.screen} />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${sx} ${sy})`}>{children}</g>
      </g>
      <circle cx={x + w / 2} cy={y + 22} r="5" fill="#000" stroke="#1f2333" />
    </g>
  );
}

const weekBars = [20, 34, 26, 44, 30, 50, 14];
const history = [
  { name: "Piernas", day: "Lun", time: "50 min" },
  { name: "Pecho + Tríceps", day: "Mié", time: "45 min" },
  { name: "Hombros", day: "Jue", time: "40 min" },
];
const exercises = [
  { name: "Dominadas", detail: "4 × 8 · peso corporal", state: "done" },
  { name: "Remo con barra", detail: "4 × 10 · 40 kg", state: "done" },
  { name: "Jalón al pecho", detail: "3 × 12 · 35 kg", state: "current" },
  { name: "Curl con barra", detail: "3 × 10 · 20 kg", state: "todo" },
  { name: "Curl martillo", detail: "3 × 12 · 10 kg", state: "todo" },
] as const;

const features = [
  { icon: ListChecks, text: "Rutinas y ejercicios personalizados" },
  { icon: TrendingUp, text: "Seguimiento de progreso e historial" },
  { icon: Database, text: "Guardado local con SQLite" },
  { icon: Cloud, text: "Sincronización con Firebase" },
];

export function FitnessMockup() {
  return (
    <MockupSvg label="GymPro: aplicación Android de gestión y seguimiento de entrenamientos">
      <defs>
        <linearGradient id="fit-brand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.cyan} />
          <stop offset="1" stopColor={C.violet} />
        </linearGradient>
        <linearGradient id="fit-today" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6d4cf0" />
          <stop offset="1" stopColor={C.blue} />
        </linearGradient>
        <radialGradient id="fit-glow-a" cx="0.1" cy="0.95" r="0.7">
          <stop offset="0" stopColor={C.cyan} stopOpacity="0.2" />
          <stop offset="1" stopColor={C.cyan} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fit-glow-b" cx="0.85" cy="0.1" r="0.65">
          <stop offset="0" stopColor={C.violet} stopOpacity="0.3" />
          <stop offset="1" stopColor={C.violet} stopOpacity="0" />
        </radialGradient>
        <filter id="fit-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <rect width="1200" height="675" fill={C.bg} />
      <rect width="1200" height="675" fill="url(#fit-glow-a)" />
      <rect width="1200" height="675" fill="url(#fit-glow-b)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={520 + i * 90} y1="0" x2={340 + i * 90} y2="675" stroke="#fff" strokeOpacity="0.03" strokeWidth="18" />
      ))}

      {/* Marca y propuesta */}
      <rect x="70" y="86" width="54" height="54" rx="15" fill="url(#fit-brand)" />
      <Icon as={Dumbbell} x={83} y={99} size={28} color="#fff" strokeWidth={2.2} />
      <T x={140} y={128} size={38} weight={700} fill={C.fg}>GymPro</T>

      <T x={70} y={222} size={44} weight={700} fill={C.fg}>Entrená. Registrá.</T>
      <T x={70} y={274} size={44} weight={700} fill="url(#fit-brand)">Progresá.</T>
      <T x={70} y={320} size={17} fill={C.muted}>Gestión y seguimiento de entrenamientos</T>
      <T x={70} y={344} size={17} fill={C.muted}>en una aplicación Android.</T>

      {features.map((f, i) => {
        const y = 386 + i * 52;
        return (
          <g key={f.text}>
            <rect x="70" y={y} width="38" height="38" rx="11" fill="rgb(34 211 238 / 0.1)" stroke="rgb(34 211 238 / 0.3)" />
            <Icon as={f.icon} x={80} y={y + 10} size={18} color={C.cyan} />
            <T x={122} y={y + 24} size={15} fill={C.fg}>{f.text}</T>
          </g>
        );
      })}
      <T x={70} y={622} size={12} mono fill={C.subtle} letterSpacing={1}>KOTLIN · FIREBASE · SQLITE</T>

      {/* Teléfono trasero: detalle de rutina */}
      <Phone id="fit-clip-b" x={870} y={78} w={230} h={560} rotate={7}>
        <Icon as={ChevronLeft} x={12} y={40} size={18} color={C.muted} />
        <T x={36} y={54} size={15} weight={700} fill={C.fg}>Espalda + Bíceps</T>
        <T x={14} y={80} size={10} fill={C.muted}>Rutina · 5 ejercicios · 55 min</T>

        <rect x="14" y="94" width="186" height="58" rx="14" fill="rgb(34 211 238 / 0.1)" stroke="rgb(34 211 238 / 0.4)" />
        <Icon as={Timer} x={26} y={113} size={20} color={C.cyan} />
        <T x={56} y={116} size={10} fill={C.muted}>Descanso</T>
        <T x={56} y={138} size={20} weight={700} mono fill={C.fg}>01:30</T>

        {exercises.map((e, i) => {
          const y = 168 + i * 58;
          const done = e.state === "done";
          const current = e.state === "current";
          return (
            <g key={e.name}>
              <rect
                x="14"
                y={y}
                width="186"
                height="48"
                rx="12"
                fill={C.card}
                stroke={current ? C.violet : "none"}
                strokeWidth="1.5"
              />
              <circle cx="36" cy={y + 24} r="10" fill={done ? C.cyan : "none"} stroke={done ? C.cyan : C.subtle} strokeWidth="1.5" />
              {done && <Icon as={Check} x={29} y={y + 17} size={14} color={C.screen} strokeWidth={3} />}
              <T x={56} y={y + 21} size={11} weight={600} fill={done ? C.muted : C.fg}>{e.name}</T>
              <T x={56} y={y + 37} size={10} fill={current ? "#c4b5fd" : C.subtle}>{e.detail}</T>
            </g>
          );
        })}
        <rect x="14" y="474" width="186" height="40" rx="20" fill="url(#fit-brand)" />
        <T x={107} y={499} size={12} weight={700} fill="#fff" textAnchor="middle">Registrar serie</T>
      </Phone>

      {/* Teléfono frontal: inicio */}
      <Phone id="fit-clip-a" x={630} y={46} w={240} h={590} rotate={-4}>
        <T x={20} y={30} size={11} weight={600} fill={C.fg}>9:41</T>
        <rect x="178" y="22" width="26" height="10" rx="3" fill="none" stroke={C.muted} />
        <rect x="180" y="24" width="18" height="6" rx="1.5" fill={C.muted} />

        <T x={18} y={72} size={19} weight={700} fill={C.fg}>Hola, Ezequiel</T>
        <T x={18} y={90} size={11} fill={C.muted}>Tu progreso, tu meta.</T>
        <rect x="138" y="79" width="76" height="18" rx="9" fill="rgb(52 211 153 / 0.14)" />
        <Icon as={Cloud} x={145} y={82} size={12} color={C.green} />
        <T x={161} y={92} size={9} weight={600} fill={C.green}>Sincronizado</T>

        <rect x="14" y="106" width="196" height="120" rx="18" fill="url(#fit-today)" />
        <T x={28} y={132} size={11} fill="rgb(255 255 255 / 0.8)">Entrenamiento de hoy</T>
        <T x={28} y={155} size={16} weight={700} fill="#fff">Espalda + Bíceps</T>
        <T x={28} y={173} size={11} fill="rgb(255 255 255 / 0.8)">5 ejercicios · 55 min</T>
        <rect x="28" y="186" width="92" height="28" rx="14" fill="#fff" />
        <T x={74} y={205} size={12} weight={700} fill="#5b3fd8" textAnchor="middle">Empezar</T>
        <Icon as={Dumbbell} x={150} y={150} size={44} color="rgb(255 255 255 / 0.9)" strokeWidth={1.8} />

        <T x={18} y={256} size={13} weight={600} fill={C.fg}>Progreso semanal</T>
        <T x={206} y={256} size={11} weight={600} fill={C.green} textAnchor="end">▲ 5%</T>
        <circle cx="62" cy="314" r="36" fill="none" stroke="rgb(148 163 214 / 0.12)" strokeWidth="8" />
        <path d={arcPath(62, 314, 36, 0, 0.78 * 360)} fill="none" stroke={C.cyan} strokeWidth="8" strokeLinecap="round" />
        <T x={62} y={317} size={15} weight={700} fill={C.fg} textAnchor="middle">78%</T>
        <T x={62} y={331} size={8} fill={C.muted} textAnchor="middle">del objetivo</T>
        {weekBars.map((h, i) => {
          const bx = 118 + i * 13;
          return (
            <g key={i}>
              <rect x={bx} y={344 - h} width="8" height={h} rx="3" fill={i === 5 ? C.cyan : C.violet} fillOpacity={i === 5 ? 1 : 0.7} />
              <T x={bx + 4} y={358} size={8} fill={C.subtle} textAnchor="middle">{"LMMJVSD"[i]}</T>
            </g>
          );
        })}

        <T x={18} y={392} size={13} weight={600} fill={C.fg}>Últimos entrenamientos</T>
        {history.map((s, i) => {
          const y = 404 + i * 40;
          return (
            <g key={s.name}>
              <rect x="14" y={y} width="196" height="32" rx="10" fill={C.card} />
              <T x={26} y={y + 20} size={11} fill={C.fg}>{s.name}</T>
              <T x={198} y={y + 20} size={10} fill={C.muted} textAnchor="end">{s.day} · {s.time}</T>
            </g>
          );
        })}

        <rect x="0" y="522" width="224" height="52" fill="#0f1220" />
        <line x1="0" y1="522" x2="224" y2="522" stroke={C.line} />
        {[
          { icon: House, label: "Inicio" },
          { icon: Dumbbell, label: "Rutinas" },
          { icon: BarChart3, label: "Progreso" },
          { icon: User, label: "Perfil" },
        ].map((n, i) => {
          const cx = 28 + i * 56;
          const active = i === 0;
          return (
            <g key={n.label}>
              <Icon as={n.icon} x={cx - 9} y={532} size={18} color={active ? C.cyan : C.subtle} />
              <T x={cx} y={564} size={8} fill={active ? C.cyan : C.subtle} textAnchor="middle">{n.label}</T>
            </g>
          );
        })}
      </Phone>
    </MockupSvg>
  );
}
