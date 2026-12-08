import {
  Bell,
  ChevronDown,
  DollarSign,
  FileText,
  LayoutDashboard,
  Package,
  Receipt,
  Search,
  ShoppingCart,
  Sparkles,
  Upload,
  UserPlus,
  Users,
  Workflow,
} from "lucide-react";
import { arcPath, Icon, MockupSvg, seriesPoints, T } from "@/components/mockups/MockupPrimitives";

/**
 * Mockup conceptual — Sistema de Gestión y Análisis Estadístico de Ventas para PyMEs.
 * Identidad: dashboard oscuro, azul eléctrico + violeta. Datos de ejemplo.
 */
const C = {
  bg: "#090b17",
  side: "#0c0f1f",
  card: "#111527",
  line: "rgb(148 163 214 / 0.14)",
  fg: "#e8ebf4",
  muted: "#8a93ab",
  subtle: "#5d6683",
  blue: "#4f7cff",
  violet: "#8b5cf6",
  cyan: "#22d3ee",
  pink: "#f472b6",
  green: "#34d399",
};

const nav = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Upload, label: "Importar datos" },
  { icon: ShoppingCart, label: "Ventas" },
  { icon: Package, label: "Productos" },
  { icon: Users, label: "Clientes" },
  { icon: FileText, label: "Reportes" },
  { icon: Workflow, label: "Automatizaciones" },
];

const kpis = [
  { icon: ShoppingCart, label: "Ventas totales", value: "$2.850.750", delta: "+12,5%", color: C.blue },
  { icon: Receipt, label: "Tickets emitidos", value: "1.248", delta: "+8,3%", color: C.violet },
  { icon: DollarSign, label: "Ticket promedio", value: "$2.284", delta: "+3,9%", color: C.cyan },
  { icon: UserPlus, label: "Clientes nuevos", value: "342", delta: "+15,7%", color: C.pink },
];

const current = [1.1, 1.4, 1.25, 1.7, 1.55, 1.95, 1.8, 2.2, 2.05, 2.5, 2.4, 2.85];
const previous = [1.0, 1.1, 1.2, 1.15, 1.3, 1.4, 1.35, 1.5, 1.6, 1.55, 1.7, 1.8];

const categories = [
  { label: "Almacén", pct: 38, color: C.blue },
  { label: "Bebidas", pct: 27, color: C.violet },
  { label: "Limpieza", pct: 20, color: C.cyan },
  { label: "Otros", pct: 15, color: "#4b5270" },
];

/** Arcos de la dona: cada segmento empieza donde termina la suma de los anteriores. */
const arcs = categories.map((c, i) => {
  const before = categories.slice(0, i).reduce((sum, x) => sum + x.pct, 0);
  const start = (before / 100) * 360;
  const end = ((before + c.pct) / 100) * 360;
  return { ...c, d: arcPath(965, 412, 56, start + 1.5, end - 1.5) };
});

const toPoints =(pts: readonly (readonly [number, number])[]) =>
  pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

export function AnalyticsMockup() {
  const plot = { x: 300, y: 330, w: 520, h: 150 };
  const pts = seriesPoints(current, plot.x, plot.y, plot.w, plot.h, 3);
  const prev = seriesPoints(previous, plot.x, plot.y, plot.w, plot.h, 3);
  const base = plot.y + plot.h;
  const area = `M ${pts[0][0]} ${base} ${pts.map(([x, y]) => `L ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")} L ${pts[pts.length - 1][0]} ${base} Z`;
  const [lx, ly] = pts[pts.length - 1];

  return (
    <MockupSvg label="Sistema de Análisis de Ventas para PyMEs: dashboard de ventas">
      <defs>
        <linearGradient id="an-active" x1="0" x2="1">
          <stop offset="0" stopColor={C.blue} />
          <stop offset="1" stopColor={C.violet} />
        </linearGradient>
        <linearGradient id="an-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.violet} stopOpacity="0.45" />
          <stop offset="1" stopColor={C.violet} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="an-ai" x1="0" x2="1">
          <stop offset="0" stopColor="#1d1846" />
          <stop offset="1" stopColor={C.card} />
        </linearGradient>
        <radialGradient id="an-glow" cx="0.8" cy="0" r="0.8">
          <stop offset="0" stopColor={C.violet} stopOpacity="0.22" />
          <stop offset="1" stopColor={C.violet} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="675" fill={C.bg} />
      <rect width="1200" height="675" fill="url(#an-glow)" />

      {/* Sidebar */}
      <rect width="220" height="675" fill={C.side} />
      <line x1="220" y1="0" x2="220" y2="675" stroke={C.line} />
      <rect x="24" y="26" width="40" height="40" rx="11" fill="url(#an-active)" />
      <rect x="34" y="46" width="5" height="12" rx="1.5" fill="#fff" />
      <rect x="42" y="40" width="5" height="18" rx="1.5" fill="#fff" />
      <rect x="50" y="34" width="5" height="24" rx="1.5" fill="#fff" />
      <T x={76} y={44} size={16} weight={600} fill={C.fg}>Análisis</T>
      <T x={76} y={63} size={13} fill={C.muted}>PyMEs</T>

      {nav.map((item, i) => {
        const y = 124 + i * 46;
        const active = i === 0;
        return (
          <g key={item.label}>
            {active && <rect x="14" y={y - 20} width="192" height="40" rx="10" fill="url(#an-active)" />}
            <Icon as={item.icon} x={30} y={y - 9} size={18} color={active ? "#fff" : C.muted} />
            <T x={58} y={y + 5} size={14} weight={active ? 600 : 400} fill={active ? "#fff" : C.muted}>
              {item.label}
            </T>
          </g>
        );
      })}

      <rect x="14" y="462" width="192" height="168" rx="14" fill="#141933" stroke="rgb(139 92 246 / 0.35)" />
      <Icon as={Sparkles} x={30} y={480} size={22} color="#c4b5fd" />
      <T x={30} y={526} size={15} weight={600} fill={C.fg}>Asistente IA</T>
      <T x={30} y={548} size={12} fill={C.muted}>Preguntá sobre tus</T>
      <T x={30} y={564} size={12} fill={C.muted}>ventas y tendencias</T>
      <rect x="30" y="582" width="160" height="34" rx="17" fill="url(#an-active)" />
      <T x={110} y={604} size={13} weight={600} fill="#fff" textAnchor="middle">Analizar datos</T>

      {/* Topbar */}
      <rect x="244" y="22" width="380" height="40" rx="20" fill={C.card} stroke={C.line} />
      <Icon as={Search} x={262} y={33} size={18} color={C.subtle} />
      <T x={290} y={47} size={13} fill={C.subtle}>Buscar productos, clientes, reportes…</T>
      <Icon as={Bell} x={1082} y={33} size={20} color={C.muted} />
      <circle cx="1152" cy="42" r="19" fill="url(#an-active)" />
      <T x={1152} y={47} size={13} weight={700} fill="#fff" textAnchor="middle">EG</T>

      {/* Título */}
      <T x={244} y={110} size={26} weight={600} fill={C.fg}>Dashboard de ventas</T>
      <T x={244} y={133} size={13} fill={C.muted}>Resumen del negocio · datos importados desde planillas</T>
      <rect x="1036" y="88" width="144" height="36" rx="10" fill={C.card} stroke={C.line} />
      <T x={1052} y={111} size={13} fill={C.fg}>Últimos 30 días</T>
      <Icon as={ChevronDown} x={1154} y={98} size={15} color={C.muted} />

      {/* KPIs */}
      {kpis.map((k, i) => {
        const x = 244 + i * 238;
        const y = 152;
        return (
          <g key={k.label}>
            <rect x={x} y={y} width="222" height="102" rx="14" fill={C.card} stroke={C.line} />
            <rect x={x + 18} y={y + 16} width="34" height="34" rx="9" fill={k.color} fillOpacity="0.16" />
            <Icon as={k.icon} x={x + 26} y={y + 24} size={18} color={k.color} />
            <T x={x + 204} y={y + 38} size={12} weight={600} fill={C.green} textAnchor="end">▲ {k.delta}</T>
            <T x={x + 18} y={y + 70} size={12} fill={C.muted}>{k.label}</T>
            <T x={x + 18} y={y + 92} size={21} weight={700} fill={C.fg}>{k.value}</T>
          </g>
        );
      })}

      {/* Evolución de ventas */}
      <rect x="244" y="270" width="600" height="250" rx="14" fill={C.card} stroke={C.line} />
      <T x={264} y={300} size={15} weight={600} fill={C.fg}>Evolución de ventas</T>
      <circle cx="444" cy="295" r="4" fill={C.violet} />
      <T x={454} y={299} size={12} fill={C.muted}>Actual</T>
      <circle cx="510" cy="295" r="4" fill="#4b5270" />
      <T x={520} y={299} size={12} fill={C.muted}>Mes anterior</T>
      {["$3M", "$2M", "$1M", "$0"].map((l, i) => {
        const y = plot.y + (plot.h / 3) * i;
        return (
          <g key={l}>
            <line x1={plot.x} x2={plot.x + plot.w} y1={y} y2={y} stroke={C.line} strokeDasharray="3 5" />
            <T x={plot.x - 10} y={y + 4} size={11} fill={C.subtle} textAnchor="end">{l}</T>
          </g>
        );
      })}
      <path d={area} fill="url(#an-area)" />
      <polyline points={toPoints(prev)} fill="none" stroke="#4b5270" strokeWidth="2" strokeDasharray="5 5" />
      <polyline points={toPoints(pts)} fill="none" stroke="url(#an-active)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map(([x, y], i) => (i % 2 === 1 ? <circle key={i} cx={x} cy={y} r="3.5" fill={C.violet} /> : null))}
      <circle cx={lx} cy={ly} r="7" fill={C.violet} stroke="#fff" strokeWidth="2.5" />
      <rect x={lx - 96} y={ly - 13} width="78" height="26" rx="8" fill={C.violet} />
      <T x={lx - 57} y={ly + 4} size={12} weight={700} fill="#fff" textAnchor="middle">$2,85M</T>
      {["Sem 1", "Sem 2", "Sem 3", "Sem 4"].map((l, i) => (
        <T key={l} x={plot.x + 40 + i * 145} y={505} size={11} fill={C.subtle} textAnchor="middle">{l}</T>
      ))}

      {/* Ventas por categoría */}
      <rect x="860" y="270" width="320" height="250" rx="14" fill={C.card} stroke={C.line} />
      <T x={880} y={300} size={15} weight={600} fill={C.fg}>Ventas por categoría</T>
      <circle cx="965" cy="412" r="56" fill="none" stroke="rgb(148 163 214 / 0.08)" strokeWidth="22" />
      {arcs.map((a) => (
        <path key={a.label} d={a.d} fill="none" stroke={a.color} strokeWidth="22" />
      ))}
      <T x={965} y={414} size={16} weight={700} fill={C.fg} textAnchor="middle">$2,85M</T>
      <T x={965} y={432} size={11} fill={C.muted} textAnchor="middle">total</T>
      {categories.map((c, i) => {
        const y = 368 + i * 30;
        return (
          <g key={c.label}>
            <circle cx="1050" cy={y - 4} r="5" fill={c.color} />
            <T x={1062} y={y} size={12} fill={C.fg}>{c.label}</T>
            <T x={1162} y={y} size={12} fill={C.muted} textAnchor="end">{c.pct}%</T>
          </g>
        );
      })}

      {/* Insight IA */}
      <rect x="244" y="536" width="600" height="96" rx="14" fill="url(#an-ai)" stroke="rgb(139 92 246 / 0.4)" />
      <Icon as={Sparkles} x={264} y={554} size={18} color="#c4b5fd" />
      <T x={292} y={568} size={13} weight={600} fill="#c4b5fd">Insight generado con IA</T>
      <T x={264} y={596} size={13} fill={C.fg}>Las ventas de Bebidas crecieron 18% los viernes. Sugerencia: reforzar</T>
      <T x={264} y={616} size={13} fill={C.fg}>el stock antes del fin de semana y revisar precios de Almacén.</T>

      {/* Importación */}
      <rect x="860" y="536" width="320" height="96" rx="14" fill={C.card} stroke={C.line} />
      <Icon as={Upload} x={880} y={554} size={18} color={C.cyan} />
      <T x={906} y={568} size={13} weight={600} fill={C.fg}>Última importación</T>
      <T x={1160} y={568} size={12} weight={600} fill={C.cyan} textAnchor="end">100%</T>
      <T x={880} y={594} size={12} fill={C.muted}>ventas_noviembre.xlsx · 1.248 filas</T>
      <rect x="880" y="608" width="280" height="6" rx="3" fill="rgb(148 163 214 / 0.12)" />
      <rect x="880" y="608" width="280" height="6" rx="3" fill={C.cyan} />
    </MockupSvg>
  );
}
