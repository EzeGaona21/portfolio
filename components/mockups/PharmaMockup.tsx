import {
  Bell,
  Boxes,
  FileText,
  LayoutDashboard,
  Package,
  Pencil,
  Pill,
  Plus,
  Search,
  Server,
  Settings,
  ShoppingCart,
  Trash2,
  TriangleAlert,
  Users,
} from "lucide-react";
import { Icon, MockupSvg, T } from "@/components/mockups/MockupPrimitives";

/**
 * Mockup conceptual — Vida+ (sistema de gestión farmacéutica, CRUD con Node.js + Express + SQLite).
 * Identidad: panel claro, verde esmeralda + teal sobre barra lateral oscura. Datos de ejemplo.
 */
const C = {
  side: "#071719",
  panel: "#eef3f5",
  card: "#ffffff",
  line: "#e2e8f0",
  head: "#f8fafc",
  ink: "#0f172a",
  muted: "#64748b",
  emerald: "#10b981",
  teal: "#14b8a6",
  sky: "#0ea5e9",
  amber: "#f59e0b",
  red: "#ef4444",
  sideMuted: "#8aa4a8",
};

const nav = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Package, label: "Productos" },
  { icon: ShoppingCart, label: "Ventas" },
  { icon: Boxes, label: "Stock" },
  { icon: Users, label: "Clientes" },
  { icon: FileText, label: "Reportes" },
  { icon: Settings, label: "Configuración" },
];

const kpis = [
  { icon: Pill, label: "Productos activos", value: "485", color: C.emerald },
  { icon: ShoppingCart, label: "Ventas del mes", value: "$1.250.750", color: C.sky },
  { icon: TriangleAlert, label: "Stock crítico", value: "3 productos", color: C.amber },
];

type Level = "critical" | "low" | "ok";
const rows: { name: string; pres: string; code: string; stock: number; level: Level; price: string }[] = [
  { name: "Paracetamol 500 mg", pres: "Comprimidos × 20", code: "PAR-500", stock: 5, level: "critical", price: "$2.350" },
  { name: "Ibuprofeno 400 mg", pres: "Comprimidos × 10", code: "IBU-400", stock: 8, level: "low", price: "$3.120" },
  { name: "Amoxicilina 500 mg", pres: "Cápsulas × 16", code: "AMX-500", stock: 12, level: "low", price: "$6.480" },
  { name: "Loratadina 10 mg", pres: "Comprimidos × 10", code: "LOR-010", stock: 64, level: "ok", price: "$2.890" },
  { name: "Omeprazol 20 mg", pres: "Cápsulas × 14", code: "OME-020", stock: 120, level: "ok", price: "$4.150" },
];

const levelStyle: Record<Level, { bg: string; fg: string }> = {
  critical: { bg: "#fee2e2", fg: "#b91c1c" },
  low: { bg: "#fef3c7", fg: "#b45309" },
  ok: { bg: "#d1fae5", fg: "#047857" },
};

const activity = [
  { icon: Plus, color: C.emerald, title: "Producto creado", detail: "Loratadina 10 mg · hace 5 min" },
  { icon: Pencil, color: C.sky, title: "Stock actualizado", detail: "Ibuprofeno 400 mg · hace 20 min" },
  { icon: Trash2, color: C.red, title: "Producto dado de baja", detail: "Código DIC-075 · hace 1 h" },
];

export function PharmaMockup() {
  return (
    <MockupSvg label="Vida+: sistema de gestión farmacéutica, inventario de productos" watermarkTone="light">
      <defs>
        <linearGradient id="ph-brand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34d399" />
          <stop offset="1" stopColor={C.teal} />
        </linearGradient>
        <radialGradient id="ph-glow" cx="0" cy="0" r="1">
          <stop offset="0" stopColor={C.emerald} stopOpacity="0.25" />
          <stop offset="1" stopColor={C.emerald} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="675" fill={C.side} />
      <rect width="420" height="420" fill="url(#ph-glow)" />

      {/* Sidebar */}
      <rect x="44" y="30" width="14" height="42" rx="4" fill="url(#ph-brand)" />
      <rect x="30" y="44" width="42" height="14" rx="4" fill="url(#ph-brand)" />
      <T x={86} y={61} size={26} weight={700} fill="#fff">Vida+</T>

      {nav.map((item, i) => {
        const y = 124 + i * 46;
        const active = i === 1;
        return (
          <g key={item.label}>
            {active && (
              <>
                <rect x="14" y={y - 20} width="192" height="40" rx="10" fill="rgb(16 185 129 / 0.16)" />
                <rect x="14" y={y - 12} width="3" height="24" rx="1.5" fill={C.emerald} />
              </>
            )}
            <Icon as={item.icon} x={32} y={y - 9} size={18} color={active ? "#6ee7b7" : C.sideMuted} />
            <T x={60} y={y + 5} size={14} weight={active ? 600 : 400} fill={active ? "#fff" : C.sideMuted}>
              {item.label}
            </T>
          </g>
        );
      })}

      <rect x="14" y="540" width="192" height="94" rx="14" fill="rgb(255 255 255 / 0.04)" stroke="rgb(255 255 255 / 0.1)" />
      <Icon as={Server} x={30} y={558} size={18} color="#6ee7b7" />
      <T x={56} y={572} size={13} weight={600} fill="#fff">API REST</T>
      <T x={30} y={598} size={11} fill={C.sideMuted}>Node.js · Express · SQLite</T>
      <circle cx="34" cy="616" r="4" fill={C.emerald} />
      <T x={44} y={620} size={11} fill="#6ee7b7">Conectada</T>

      {/* Panel de contenido */}
      <rect x="232" y="12" width="956" height="651" rx="20" fill={C.panel} />

      <rect x="252" y="30" width="400" height="40" rx="12" fill={C.card} stroke={C.line} />
      <Icon as={Search} x={268} y={41} size={18} color={C.muted} />
      <T x={296} y={55} size={13} fill={C.muted}>Buscar medicamento o código…</T>
      <Icon as={Bell} x={962} y={40} size={20} color={C.muted} />
      <rect x="1006" y="30" width="162" height="40" rx="12" fill={C.emerald} />
      <Icon as={Plus} x={1022} y={41} size={18} color="#fff" strokeWidth={2.5} />
      <T x={1046} y={55} size={13} weight={600} fill="#fff">Nuevo producto</T>

      <T x={252} y={112} size={24} weight={700} fill={C.ink}>Inventario de productos</T>
      <T x={252} y={134} size={13} fill={C.muted}>Alta, consulta, edición y baja de productos</T>

      {kpis.map((k, i) => {
        const x = 252 + i * 211;
        const y = 152;
        return (
          <g key={k.label}>
            <rect x={x} y={y} width="197" height="82" rx="14" fill={C.card} stroke={C.line} />
            <rect x={x + 16} y={y + 22} width="38" height="38" rx="10" fill={k.color} fillOpacity="0.12" />
            <Icon as={k.icon} x={x + 26} y={y + 32} size={18} color={k.color} />
            <T x={x + 66} y={y + 36} size={12} fill={C.muted}>{k.label}</T>
            <T x={x + 66} y={y + 60} size={19} weight={700} fill={C.ink}>{k.value}</T>
          </g>
        );
      })}

      {/* Tabla CRUD */}
      <rect x="252" y="250" width="620" height="390" rx="14" fill={C.card} stroke={C.line} />
      <T x={272} y={282} size={15} weight={600} fill={C.ink}>Productos</T>
      <rect x="716" y="266" width="58" height="24" rx="12" fill="rgb(16 185 129 / 0.12)" />
      <T x={745} y={282} size={11} weight={600} fill="#047857" textAnchor="middle">Todos</T>
      <rect x="782" y="266" width="76" height="24" rx="12" fill="#f1f5f9" />
      <T x={820} y={282} size={11} fill={C.muted} textAnchor="middle">Bajo stock</T>

      <rect x="253" y="300" width="618" height="32" fill={C.head} />
      {[
        ["PRODUCTO", 272],
        ["CÓDIGO", 476],
        ["STOCK", 566],
        ["PRECIO", 656],
        ["ACCIONES", 784],
      ].map(([label, x]) => (
        <T key={label} x={x as number} y={320} size={10} weight={600} fill={C.muted} letterSpacing={0.8}>
          {label}
        </T>
      ))}

      {rows.map((r, i) => {
        const y = 332 + i * 52;
        const s = levelStyle[r.level];
        return (
          <g key={r.code}>
            {i > 0 && <line x1="268" x2="856" y1={y} y2={y} stroke={C.line} />}
            <T x={272} y={y + 23} size={13} weight={600} fill={C.ink}>{r.name}</T>
            <T x={272} y={y + 40} size={11} fill={C.muted}>{r.pres}</T>
            <T x={476} y={y + 31} size={12} mono fill={C.muted}>{r.code}</T>
            <rect x="566" y={y + 15} width="58" height="22" rx="11" fill={s.bg} />
            <T x={595} y={y + 30} size={11} weight={600} fill={s.fg} textAnchor="middle">{r.stock} u.</T>
            <T x={656} y={y + 31} size={13} fill={C.ink}>{r.price}</T>
            <rect x="784" y={y + 12} width="28" height="28" rx="8" fill="#f1f5f9" />
            <Icon as={Pencil} x={791} y={y + 19} size={14} color={C.muted} />
            <rect x="820" y={y + 12} width="28" height="28" rx="8" fill="#fef2f2" />
            <Icon as={Trash2} x={827} y={y + 19} size={14} color={C.red} />
          </g>
        );
      })}
      <line x1="268" x2="856" y1="594" y2="594" stroke={C.line} />
      <T x={272} y={622} size={11} fill={C.muted}>Mostrando 5 de 485 productos</T>
      {["‹", "1", "2", "3", "›"].map((p, i) => {
        const x = 736 + i * 26;
        const active = p === "1";
        return (
          <g key={p + i}>
            <rect x={x} y="606" width="22" height="22" rx="6" fill={active ? C.emerald : "#f1f5f9"} />
            <T x={x + 11} y={621} size={11} weight={600} fill={active ? "#fff" : C.muted} textAnchor="middle">{p}</T>
          </g>
        );
      })}

      {/* Stock crítico */}
      <rect x="888" y="152" width="280" height="246" rx="14" fill={C.card} stroke={C.line} />
      <Icon as={TriangleAlert} x={908} y={172} size={18} color={C.amber} />
      <T x={934} y={186} size={15} weight={600} fill={C.ink}>Stock crítico</T>
      {rows.slice(0, 3).map((r, i) => {
        const y = 206 + i * 48;
        const s = levelStyle[r.level];
        return (
          <g key={r.code}>
            <T x={908} y={y + 18} size={13} weight={600} fill={C.ink}>{r.name}</T>
            <T x={908} y={y + 34} size={11} fill={C.muted}>Mínimo sugerido: 20 u.</T>
            <rect x="1094" y={y + 10} width="54" height="22" rx="11" fill={s.bg} />
            <T x={1121} y={y + 25} size={11} weight={600} fill={s.fg} textAnchor="middle">{r.stock} u.</T>
          </g>
        );
      })}
      <rect x="908" y="352" width="240" height="32" rx="10" fill="rgb(16 185 129 / 0.1)" />
      <T x={1028} y={372} size={12} weight={600} fill="#047857" textAnchor="middle">Ver stock completo →</T>

      {/* Actividad reciente */}
      <rect x="888" y="414" width="280" height="226" rx="14" fill={C.card} stroke={C.line} />
      <T x={908} y={446} size={15} weight={600} fill={C.ink}>Actividad reciente</T>
      {activity.map((a, i) => {
        const y = 476 + i * 52;
        return (
          <g key={a.title}>
            <circle cx="924" cy={y + 8} r="15" fill={a.color} fillOpacity="0.12" />
            <Icon as={a.icon} x={917} y={y + 1} size={14} color={a.color} strokeWidth={2.4} />
            <T x={950} y={y + 5} size={12} weight={600} fill={C.ink}>{a.title}</T>
            <T x={950} y={y + 22} size={11} fill={C.muted}>{a.detail}</T>
          </g>
        );
      })}
    </MockupSvg>
  );
}
