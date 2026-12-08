/**
 * ─────────────────────────────────────────────────────────────
 *  FORMACIÓN Y EXPERIENCIA — archivo central
 * ─────────────────────────────────────────────────────────────
 *  Datos tomados del CV (public/cv). Campos opcionales (se ocultan si están vacíos):
 *  - institution: institución / empresa.
 *  - period: período (ej. "2023 — 2025").
 *  - credentialUrl: enlace a la credencial / certificado, si existe.
 */

export type EducationKind = "degree" | "work" | "course";

export type EducationItem = {
  id: string;
  kind: EducationKind;
  title: string;
  institution?: string;
  status?: string;
  period?: string;
  description?: string;
  highlights?: string[];
  credentialUrl?: string;
};

export const education: EducationItem[] = [
  {
    id: "tecnicatura",
    kind: "degree",
    title: "Técnico en Programación e Innovación Tecnológica",
    institution: "Instituto INCADE · Posadas, Misiones",
    status: "Finalizado",
    period: "2024 — 2026",
    description: "Formación en desarrollo de software, programación e innovación tecnológica.",
  },
  {
    id: "farmacia-mercantil",
    kind: "work",
    title: "Vendedor / Atención al cliente",
    institution: "Farmacia Mercantil · Posadas, Misiones",
    period: "Nov 2023 — Abr 2024 · Jul — Ago 2025",
    highlights: [
      "Atención y asesoramiento personalizado a clientes.",
      "Gestión de caja diaria: cobros, registro de ventas y medios de pago.",
      "Control de stock y reposición de mercadería.",
    ],
  },
  {
    id: "python-data",
    kind: "course",
    title: "Python para Ciencia de Datos y Data Analytics",
    institution: "Silicon Misiones",
    period: "2024",
    description: "Python aplicado al análisis y la ciencia de datos.",
  },
  {
    id: "auxiliar-farmacia",
    kind: "course",
    title: "Curso de Auxiliar de Farmacia",
    institution: "Instituto La FAE",
    period: "2023",
  },
];
