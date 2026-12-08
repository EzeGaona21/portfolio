import {
  Bell,
  Bot,
  ClipboardList,
  DollarSign,
  FileText,
  Hammer,
  LayoutDashboard,
  Package,
  Search,
  Sparkles,
  Truck,
  Users,
  Workflow,
} from "lucide-react";
import { Icon, MockupSvg, T } from "@/components/mockups/MockupPrimitives";

/**
 * Ilustración de ejemplo — Hammer (gestión para proveedores de materiales de construcción con IA).
 * Identidad: grafito oscuro con ámbar/naranja de obra. Datos de ejemplo.
 */
const C = {
  bg: "#0b0b0f",
  side: "#111114",
  card: "#17171c",
  line: "rgb(255 255 255 / 0.08)",
  fg: "#f4f1ea",
  muted: "#a09a8f",
  subtle: "#6d685f",
  amber: "#f59e0b",
  orange: "#f97316",
  green: "#34d399",
  red: "#f87171",
  violet: "#a78bfa",
};

const nav = [
  { icon: LayoutDashboard, label: "Panel" },
  { icon: Package, label: "Materiales" },
  { icon: ClipboardList, label: "Pedidos" },
  { icon: Users, label: "Clientes" },
  { icon: Truck, label: "Entregas" },
  { icon: FileText, label: "Reportes" },
  { icon: Bot, label: "Asistente IA" },
];

const kpis = [
  { icon: ClipboardList, label: "Pedidos del mes", value: "214", color: C.amber },
  { icon: DollarSign, label: "Facturación", value: "$18,4 M", color: C.green },
  { icon: Package, label: "Materiales", value: "1.320", color: C.orange },
  { icon: Users, label: "Clientes activos", value: "96", color: C.violet },
];

type Level = "ok" | "low" | "critical";
const stock: { name: string; unit: string; qty: string; level: Level; pct: number }[] = [
  { name: "Cemento Portland 50 kg", unit: "bolsas", qty: "320", level: "ok", pct: 0.72 },
  { name: "Hierro del 8", unit: "barras", qty: "145", level: "ok", pct: 0.58 },
  { name: "Ladrillo hueco 12×18×33", unit: "unidades", qty: "8.400", level: "ok", pct: 0.81 },
  { name: "Arena gruesa", unit: "m³", qty: "42", level: "low", pct: 0.28 },
  { name: "Cal hidratada 25 kg", unit: "bolsas", qty: "18", level: "critical", pct: 0.1 },
];
const levelColor: Record<Level, string> = { ok: C.green, low: C.amber, critical: C.red };

const automations: [string, boolean][] = [
  ["Reposición de stock crítico", true],
  ["Aviso de entregas a clientes", true],
  ["Reporte semanal de ventas", false],
];

export function ConstructionMockup() {
  return (
    <MockupSvg label="Hammer: sistema de gestión para proveedores de materiales de construcción">
      <defs>
        <linearGradient id="hm-brand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.amber} />
          <stop offset="1" stopColor={C.orange} />
        </linearGradient>
        <radialGradient id="hm-glow" cx="0.85" cy="0.05" r="0.7">
          <stop offset="0" stopColor={C.orange} stopOpacity="0.22" />
          <stop offset="1" stopColor={C.orange} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hm-ai" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a1d0b" />
          <stop offset="1" stopColor={C.card} />
        </linearGradient>
        <pattern id="hm-stripes" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="14" fill={C.amber} />
        </pattern>
      </defs>

      <rect width="1200" height="675" fill={C.bg} />
      <rect width="1200" height="675" fill="url(#hm-glow)" />

      {/* Sidebar */}
      <rect width="220" height="675" fill={C.side} />
      <line x1="220" y1="0" x2="220" y2="675" stroke={C.line} />
      <rect x="24" y="26" width="42" height="42" rx="11" fill="url(#hm-brand)" />
      <Icon as={Hammer} x={34} y={36} size={22} color="#1a1205" strokeWidth={2.4} />
      <T x={78} y={54} size={22} weight={700} fill={C.fg}>Hammer</T>
      {nav.map((item, i) => {
        const y = 124 + i * 46;
        const active = i === 0;
        return (
          <g key={item.label}>
            {active && <rect x="14" y={y - 20} width="192" height="40" rx="10" fill="rgb(245 158 11 / 0.14)" />}
            {active && <rect x="14" y={y - 12} width="3" height="24" rx="1.5" fill={C.amber} />}
            <Icon as={item.icon} x={32} y={y - 9} size={18} color={active ? C.amber : C.muted} />
            <T x={60} y={y + 5} size={14} weight={active ? 600 : 400} fill={active ? C.fg : C.muted}>
              {item.label}
            </T>
          </g>
        );
      })}
      <rect x="14" y="560" width="192" height="8" rx="4" fill="url(#hm-stripes)" opacity="0.5" />
      <T x={24} y={598} size={11} fill={C.subtle}>Proveedor de materiales</T>
      <T x={24} y={616} size={13} weight={600} fill={C.fg}>Corralón San Martín</T>

      {/* Topbar */}
      <rect x="244" y="22" width="380" height="40" rx="12" fill={C.card} stroke={C.line} />
      <Icon as={Search} x={260} y={33} size={18} color={C.subtle} />
      <T x={288} y={47} size={13} fill={C.subtle}>Buscar material, cliente o pedido…</T>
      <Icon as={Bell} x={1082} y={33} size={20} color={C.muted} />
      <circle cx="1152" cy="42" r="19" fill="url(#hm-brand)" />
      <T x={1152} y={47} size={13} weight={700} fill="#1a1205" textAnchor="middle">EG</T>

      <T x={244} y={110} size={26} weight={600} fill={C.fg}>Panel del negocio</T>
      <T x={244} y={133} size={13} fill={C.muted}>Stock, pedidos y clientes en un solo lugar</T>

      {/* KPIs */}
      {kpis.map((k, i) => {
        const x = 244 + i * 238;
        const y = 152;
        return (
          <g key={k.label}>
            <rect x={x} y={y} width="222" height="92" rx="14" fill={C.card} stroke={C.line} />
            <rect x={x + 18} y={y + 18} width="36" height="36" rx="10" fill={k.color} fillOpacity="0.14" />
            <Icon as={k.icon} x={x + 27} y={y + 27} size={18} color={k.color} />
            <T x={x + 68} y={y + 38} size={12} fill={C.muted}>{k.label}</T>
            <T x={x + 68} y={y + 64} size={21} weight={700} fill={C.fg}>{k.value}</T>
          </g>
        );
      })}

      {/* Stock de materiales */}
      <rect x="244" y="260" width="600" height="372" rx="14" fill={C.card} stroke={C.line} />
      <T x={264} y={292} size={15} weight={600} fill={C.fg}>Stock de materiales</T>
      <T x={824} y={292} size={12} fill={C.amber} textAnchor="end">Ver todos →</T>
      {stock.map((s, i) => {
        const y = 314 + i * 62;
        const color = levelColor[s.level];
        return (
          <g key={s.name}>
            {i > 0 && <line x1="264" x2="824" y1={y - 6} y2={y - 6} stroke={C.line} />}
            <T x={264} y={y + 18} size={13} weight={600} fill={C.fg}>{s.name}</T>
            <T x={264} y={y + 36} size={11} fill={C.muted}>{s.unit}</T>
            <rect x="560" y={y + 14} width="160" height="6" rx="3" fill="rgb(255 255 255 / 0.07)" />
            <rect x="560" y={y + 14} width={160 * s.pct} height="6" rx="3" fill={color} />
            <T x={824} y={y + 22} size={15} weight={700} fill={color} textAnchor="end">{s.qty}</T>
          </g>
        );
      })}

      {/* Asistente IA */}
      <rect x="860" y="260" width="320" height="226" rx="14" fill="url(#hm-ai)" stroke="rgb(245 158 11 / 0.35)" />
      <Icon as={Sparkles} x={880} y={278} size={18} color={C.amber} />
      <T x={906} y={292} size={14} weight={600} fill={C.fg}>Asistente IA</T>
      <rect x="880" y="310" width="280" height="92" rx="12" fill="rgb(255 255 255 / 0.04)" />
      <T x={894} y={334} size={12} fill={C.fg}>La cal hidratada se agota en 3 días</T>
      <T x={894} y={352} size={12} fill={C.fg}>al ritmo de venta actual. ¿Genero el</T>
      <T x={894} y={370} size={12} fill={C.fg}>pedido al proveedor habitual?</T>
      <T x={894} y={390} size={10} fill={C.muted}>Basado en ventas de los últimos 30 días</T>
      <rect x="880" y="418" width="132" height="34" rx="10" fill="url(#hm-brand)" />
      <T x={946} y={440} size={12} weight={700} fill="#1a1205" textAnchor="middle">Generar pedido</T>
      <rect x="1022" y="418" width="138" height="34" rx="10" fill="none" stroke={C.line} />
      <T x={1091} y={440} size={12} fill={C.muted} textAnchor="middle">Ver detalle</T>

      {/* Automatizaciones */}
      <rect x="860" y="502" width="320" height="130" rx="14" fill={C.card} stroke={C.line} />
      <Icon as={Workflow} x={880} y={520} size={18} color={C.violet} />
      <T x={906} y={534} size={14} weight={600} fill={C.fg}>Automatizaciones</T>
      {automations.map(([label, on], i) => {
        const y = 556 + i * 24;
        return (
          <g key={label}>
            <T x={880} y={y + 12} size={12} fill={C.muted}>{label}</T>
            <rect x="1124" y={y} width="34" height="18" rx="9" fill={on ? C.amber : "rgb(255 255 255 / 0.12)"} />
            <circle cx={on ? 1149 : 1133} cy={y + 9} r="7" fill="#fff" />
          </g>
        );
      })}
    </MockupSvg>
  );
}
