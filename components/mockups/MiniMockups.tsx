import { Check, Lock, Smartphone, User, Webhook } from "lucide-react";
import type { ReactNode } from "react";
import { Icon, T } from "@/components/mockups/MockupPrimitives";
import type { OtherProjectVisual } from "@/data/projects";

/**
 * Ilustraciones de ejemplo (SVG 400×225) para las tarjetas de "Otros proyectos".
 */
const BG = "#0c0f1a";
const CARD = "#151a2b";
const LINE = "rgb(148 163 214 / 0.16)";
const FG = "#e8ebf4";
const MUTED = "#8a93ab";

function Frame({ label, accent, id, children }: { label: string; accent: string; id: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 225"
      role="img"
      aria-label={`Ilustración de presentación — ${label}`}
      className="h-full w-full"
      style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`mm-glow-${id}`} cx="0.85" cy="0.1" r="0.8">
          <stop offset="0" stopColor={accent} stopOpacity="0.3" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="225" fill={BG} />
      <rect width="400" height="225" fill={`url(#mm-glow-${id})`} />
      {children}
    </svg>
  );
}

function Window({ x, y, w, h, title, accent }: { x: number; y: number; w: number; h: number; title: string; accent: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={CARD} stroke={LINE} />
      <rect x={x} y={y} width={w} height="24" rx="8" fill="rgb(255 255 255 / 0.04)" />
      <rect x={x + 10} y={y + 9} width="6" height="6" rx="3" fill={accent} />
      <T x={x + 22} y={y + 16} size={9} weight={600} fill={FG}>{title}</T>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={x + w - 14 - i * 12} y={y + 9} width="7" height="7" rx="1.5" fill="rgb(255 255 255 / 0.14)" />
      ))}
    </g>
  );
}

function DesktopApp({ accent }: { accent: string }) {
  return (
    <Frame label="iLib" accent={accent} id="ilib">
      <Window x={40} y={26} w={320} h={176} title="iLib" accent={accent} />
      <rect x="54" y="62" width="88" height="126" rx="6" fill="rgb(255 255 255 / 0.03)" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="62" y={72 + i * 22} width="12" height="12" rx="3" fill={i === 0 ? accent : "rgb(255 255 255 / 0.12)"} />
          <rect x="80" y={76 + i * 22} width={48 - i * 6} height="5" rx="2.5" fill="rgb(255 255 255 / 0.25)" />
        </g>
      ))}
      <rect x="154" y="62" width="192" height="20" rx="5" fill="rgb(255 255 255 / 0.05)" />
      {["ID", "NOMBRE", "ESTADO"].map((c, i) => (
        <T key={c} x={162 + i * 64} y={75} size={7} weight={600} fill={MUTED} letterSpacing={0.6}>{c}</T>
      ))}
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r}>
          <line x1="154" x2="346" y1={100 + r * 18} y2={100 + r * 18} stroke={LINE} />
          <T x={162} y={95 + r * 18} size={7} fill={MUTED} fontFamily="monospace">{`00${r + 1}`}</T>
          <rect x="226" y={90 + r * 18} width={60 - r * 7} height="5" rx="2.5" fill="rgb(255 255 255 / 0.3)" />
          <rect x="290" y={88 + r * 18} width="34" height="9" rx="4.5" fill={r % 2 ? "rgb(52 211 153 / 0.2)" : `${accent}33`} />
        </g>
      ))}
      <T x={360} y={218} size={8} fill={MUTED} textAnchor="end" fontFamily="monospace">Java · Swing · MySQL</T>
    </Frame>
  );
}

function Auth({ accent }: { accent: string }) {
  return (
    <Frame label="Login seguro" accent={accent} id="auth">
      <rect x="120" y="20" width="160" height="186" rx="14" fill={CARD} stroke={LINE} />
      <circle cx="200" cy="56" r="18" fill={`${accent}26`} stroke={accent} />
      <Icon as={Lock} x={191} y={47} size={18} color={accent} />
      <T x={200} y={92} size={11} weight={700} fill={FG} textAnchor="middle">Iniciar sesión</T>
      <rect x="136" y="104" width="128" height="22" rx="6" fill="rgb(255 255 255 / 0.05)" stroke={LINE} />
      <Icon as={User} x={142} y={109} size={11} color={MUTED} />
      <rect x="158" y="113" width="60" height="4" rx="2" fill="rgb(255 255 255 / 0.25)" />
      <rect x="136" y="132" width="128" height="22" rx="6" fill="rgb(255 255 255 / 0.05)" stroke={LINE} />
      <Icon as={Lock} x={142} y={137} size={11} color={MUTED} />
      <T x={158} y={147} size={10} fill={MUTED} letterSpacing={2}>••••••••</T>
      <rect x="136" y="162" width="128" height="24" rx="7" fill={accent} />
      <T x={200} y={178} size={9} weight={700} fill="#0b1a06" textAnchor="middle">Ingresar</T>
      <rect x="292" y="60" width="86" height="22" rx="11" fill="rgb(255 255 255 / 0.04)" stroke={LINE} />
      <T x={335} y={74} size={8} fill={FG} textAnchor="middle" fontFamily="monospace">ROLE_ADMIN</T>
      <rect x="292" y="90" width="86" height="22" rx="11" fill="rgb(255 255 255 / 0.04)" stroke={LINE} />
      <T x={335} y={104} size={8} fill={FG} textAnchor="middle" fontFamily="monospace">BCrypt</T>
      <rect x="22" y="76" width="86" height="22" rx="11" fill="rgb(255 255 255 / 0.04)" stroke={LINE} />
      <T x={65} y={90} size={8} fill={FG} textAnchor="middle" fontFamily="monospace">Spring Security</T>
      <rect x="22" y="106" width="86" height="22" rx="11" fill="rgb(255 255 255 / 0.04)" stroke={LINE} />
      <T x={65} y={120} size={8} fill={FG} textAnchor="middle" fontFamily="monospace">JPA</T>
    </Frame>
  );
}

function Tasks({ accent }: { accent: string }) {
  const tasks = [
    { w: 120, done: true },
    { w: 96, done: true },
    { w: 136, done: false },
    { w: 104, done: false },
    { w: 82, done: false },
  ];
  return (
    <Frame label="Gestor de Tareas" accent={accent} id="tasks">
      <Window x={70} y={20} w={260} h={186} title="Gestor de Tareas" accent={accent} />
      <rect x="84" y="54" width="170" height="20" rx="5" fill="rgb(255 255 255 / 0.05)" stroke={LINE} />
      <rect x="92" y="62" width="70" height="4" rx="2" fill="rgb(255 255 255 / 0.2)" />
      <rect x="260" y="54" width="56" height="20" rx="5" fill={accent} />
      <T x={288} y={67} size={8} weight={700} fill="#fff" textAnchor="middle">Agregar</T>
      {tasks.map((t, i) => {
        const y = 84 + i * 23;
        return (
          <g key={i}>
            <rect x="84" y={y} width="232" height="19" rx="5" fill="rgb(255 255 255 / 0.03)" />
            <rect x="91" y={y + 4} width="11" height="11" rx="3" fill={t.done ? accent : "none"} stroke={t.done ? accent : MUTED} />
            {t.done && <Icon as={Check} x={92} y={y + 5} size={9} color="#fff" strokeWidth={3} />}
            <rect x="110" y={y + 7} width={t.w} height="5" rx="2.5" fill={t.done ? "rgb(255 255 255 / 0.15)" : "rgb(255 255 255 / 0.32)"} />
          </g>
        );
      })}
      <T x={316} y={218} size={8} fill={MUTED} textAnchor="end" fontFamily="monospace">Python · Tkinter · SQLite</T>
    </Frame>
  );
}

function Notebook({ accent }: { accent: string }) {
  const bars = [30, 52, 74, 96, 82, 60, 42, 26, 14];
  const pts = [
    [232, 150], [246, 132], [258, 140], [270, 116], [284, 122], [296, 100], [310, 104], [322, 84], [336, 90], [348, 70],
  ];
  return (
    <Frame label="Análisis exploratorio de datos" accent={accent} id="nb">
      <rect x="20" y="16" width="360" height="194" rx="10" fill={CARD} stroke={LINE} />
      <T x={34} y={36} size={9} weight={700} fill={accent}>jupyter</T>
      <T x={78} y={36} size={9} fill={MUTED}>analisis_exploratorio.ipynb</T>
      <rect x="32" y="46" width="336" height="22" rx="5" fill="rgb(255 255 255 / 0.04)" />
      <T x={40} y={61} size={8} fill={MUTED} fontFamily="monospace">In [3]:</T>
      <T x={78} y={61} size={8} fill={FG} fontFamily="monospace">{'df.groupby("mes")["ventas"].sum().plot()'}</T>
      <rect x="32" y="76" width="168" height="124" rx="6" fill="rgb(255 255 255 / 0.03)" />
      {bars.map((h, i) => (
        <rect key={i} x={44 + i * 17} y={188 - h} width="12" height={h} rx="2" fill="#4f7cff" opacity={0.5 + i * 0.04} />
      ))}
      <rect x="212" y="76" width="156" height="124" rx="6" fill="rgb(255 255 255 / 0.03)" />
      <polyline
        points={pts.map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.5" fill={accent} />
      ))}
      <line x1="224" x2="358" y1="186" y2="186" stroke={LINE} />
      <line x1="224" x2="224" y1="86" y2="186" stroke={LINE} />
    </Frame>
  );
}

function Automation({ accent }: { accent: string }) {
  return (
    <Frame label="App Inventor + n8n" accent={accent} id="auto">
      {/* Teléfono */}
      <rect x="30" y="24" width="88" height="176" rx="14" fill={CARD} stroke={LINE} strokeWidth="2" />
      <Icon as={Smartphone} x={64} y={36} size={20} color={MUTED} />
      <rect x="42" y="68" width="64" height="12" rx="4" fill="rgb(255 255 255 / 0.06)" />
      <rect x="42" y="86" width="64" height="12" rx="4" fill="rgb(255 255 255 / 0.06)" />
      <rect x="42" y="104" width="64" height="12" rx="4" fill="rgb(255 255 255 / 0.06)" />
      <rect x="42" y="126" width="64" height="18" rx="6" fill="#7cb342" />
      <T x={74} y={138} size={8} weight={700} fill="#0b1a06" textAnchor="middle">Enviar</T>
      {/* Flujo */}
      <path d="M118 112 C 140 112, 140 112, 160 112" stroke={accent} strokeWidth="2" strokeDasharray="4 4" fill="none" />
      <rect x="160" y="88" width="78" height="48" rx="10" fill={CARD} stroke={accent} />
      <Icon as={Webhook} x={170} y={98} size={14} color={accent} />
      <T x={188} y={109} size={8} weight={700} fill={FG}>Webhook</T>
      <T x={170} y={126} size={7} fill={MUTED} fontFamily="monospace">POST /registro</T>
      <path d="M238 112 C 258 112, 258 112, 276 112" stroke={accent} strokeWidth="2" fill="none" />
      <circle cx="276" cy="112" r="3" fill={accent} />
      <rect x="278" y="88" width="94" height="48" rx="10" fill={CARD} stroke="#34a853" />
      <rect x="288" y="98" width="14" height="16" rx="2" fill="#34a853" />
      <rect x="291" y="102" width="8" height="1.5" fill="#fff" />
      <rect x="291" y="106" width="8" height="1.5" fill="#fff" />
      <T x={308} y={109} size={8} weight={700} fill={FG}>Google Sheets</T>
      <T x={288} y={126} size={7} fill={MUTED} fontFamily="monospace">Agregar fila</T>
      <rect x="160" y="150" width="212" height="40" rx="8" fill="rgb(255 255 255 / 0.03)" stroke={LINE} />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          {[0, 1, 2, 3].map((c) => (
            <rect key={c} x={168 + c * 50} y={156 + r * 10} width="44" height="6" rx="2" fill={r === 0 ? "rgb(52 168 83 / 0.5)" : "rgb(255 255 255 / 0.12)"} />
          ))}
        </g>
      ))}
      <T x={200} y={40} size={9} weight={700} fill={accent}>n8n</T>
      <T x={222} y={40} size={8} fill={MUTED}>flujo automatizado</T>
    </Frame>
  );
}

export function MiniMockup({ kind, accent }: { kind: OtherProjectVisual; accent: string }) {
  switch (kind) {
    case "desktop-app":
      return <DesktopApp accent={accent} />;
    case "auth":
      return <Auth accent={accent} />;
    case "tasks":
      return <Tasks accent={accent} />;
    case "notebook":
      return <Notebook accent={accent} />;
    case "automation":
      return <Automation accent={accent} />;
  }
}
