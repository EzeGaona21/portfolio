/**
 * ─────────────────────────────────────────────────────────────
 *  FORMACIÓN — archivo central
 * ─────────────────────────────────────────────────────────────
 *  Campos opcionales (se ocultan si están vacíos):
 *  - institution: institución que dictó el curso.
 *  - period: período (ej. "2023 — 2025"). No se inventan fechas.
 *  - credentialUrl: enlace a la credencial / certificado, si existe.
 */

export type EducationKind = "degree" | "course";

export type EducationItem = {
  id: string;
  kind: EducationKind;
  title: string;
  institution?: string;
  status?: string;
  period?: string;
  description?: string;
  credentialUrl?: string;
};

export const education: EducationItem[] = [
  {
    id: "tecnicatura",
    kind: "degree",
    title: "Tecnicatura en Programación e Innovación Tecnológica",
    institution: "Instituto Incade",
    status: "Próximo a finalizar",
    description:
      "Formación en desarrollo de software, programación e innovación tecnológica.",
  },
  {
    id: "python-ciencia-datos",
    kind: "course",
    title: "Python para Ciencia de Datos",
    description: "Uso de Python aplicado al análisis y la ciencia de datos.",
  },
  {
    id: "data-analytics",
    kind: "course",
    title: "Data Analytics",
    description: "Fundamentos de análisis de datos.",
  },
  {
    id: "auxiliar-farmacia",
    kind: "course",
    title: "Auxiliar de Farmacia",
    description: "Formación complementaria en el ámbito farmacéutico.",
  },
];
