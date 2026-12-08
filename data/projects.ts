/**
 * ─────────────────────────────────────────────────────────────
 *  PROYECTOS — archivo central
 * ─────────────────────────────────────────────────────────────
 *  - links.github / links.demo: dejalos en "" si no existen.
 *    La UI oculta automáticamente los botones vacíos.
 *  - images: SOLO capturas reales de la aplicación, dentro de /public
 *    (ej. "/projects/nexora-1.webp"). Se muestran como "Capturas reales".
 *  - mockup: mockup CONCEPTUAL (diseño ilustrativo con datos de ejemplo).
 *    Siempre se rotula como "Concepto visual" y lleva marca de agua;
 *    nunca se presenta como captura.
 *  - Portada: captura real > mockup conceptual > ilustración generativa.
 *  - El orden del array define el orden en la página.
 */

export type ProjectVisual = "analytics" | "neural" | "fitness" | "pharma";
export type ProjectMockupKind = "analytics" | "fitness" | "pharma";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  /** Nombre corto para tarjetas / navegación. */
  shortTitle: string;
  category: string;
  summary: string;
  problem: string;
  objective: string;
  features: string[];
  tech: string[];
  links: {
    github: string;
    demo: string;
  };
  /** Capturas auténticas de la aplicación (nunca mockups). */
  images: ProjectImage[];
  /** Mockup conceptual opcional (se rotula como concepto, no como captura). */
  mockup?: ProjectMockupKind;
  /** Ilustración generativa usada como portada si no hay captura ni mockup. */
  visual: ProjectVisual;
  /** Color de acento (hex) para la portada y detalles. */
  accent: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "gestion-analisis-ventas-pymes",
    title: "Sistema de Gestión y Análisis Estadístico de Ventas para PyMEs",
    shortTitle: "Análisis de Ventas PyMEs",
    category: "Datos · IA · Automatización",
    summary:
      "Plataforma para importar, procesar y analizar información comercial de pequeñas y medianas empresas. Incluye visualizaciones, indicadores de ventas y herramientas de análisis asistidas por inteligencia artificial.",
    problem:
      "Muchas PyMEs registran sus ventas en planillas dispersas y no cuentan con herramientas accesibles para convertir esa información en indicadores claros que ayuden a tomar decisiones.",
    objective:
      "Centralizar la información comercial de una PyME y transformarla en visualizaciones, indicadores y análisis asistidos por inteligencia artificial.",
    features: [
      "Importación de información comercial.",
      "Procesamiento y análisis estadístico de los datos de ventas.",
      "Visualizaciones e indicadores de ventas.",
      "Herramientas de análisis asistidas por inteligencia artificial.",
      "Automatización de flujos con n8n.",
    ],
    tech: ["Python", "Next.js", "FastAPI", "Supabase", "Docker", "n8n"],
    links: { github: "", demo: "" },
    images: [],
    mockup: "analytics",
    visual: "analytics",
    accent: "#4f7cff",
    featured: true,
  },
  {
    slug: "nexora",
    title: "Nexora",
    shortTitle: "Nexora",
    category: "Inteligencia artificial · Negocios",
    summary:
      "Plataforma orientada a la inteligencia artificial y a la asistencia de negocios mediante herramientas digitales y análisis de información.",
    problem:
      "Los negocios necesitan aprovechar la información que generan, pero no siempre tienen acceso a herramientas de inteligencia artificial pensadas para su día a día.",
    objective:
      "Ofrecer una plataforma que acerque la inteligencia artificial a la gestión de negocios a través de herramientas digitales y análisis de información.",
    features: [
      "Asistencia de negocios basada en inteligencia artificial.",
      "Herramientas digitales orientadas a la gestión.",
      "Análisis de información.",
      "Aplicación web desplegada y accesible online.",
    ],
    tech: ["Next.js", "Inteligencia artificial", "Tecnologías web"],
    links: { github: "", demo: "https://nexora-app-ai.vercel.app" },
    images: [],
    visual: "neural",
    accent: "#8b5cf6",
    featured: true,
  },
  {
    slug: "gympro",
    title: "GymPro",
    shortTitle: "GymPro",
    category: "Aplicación móvil",
    summary:
      "Aplicación para la gestión y seguimiento de entrenamientos, con almacenamiento de información y funcionalidades orientadas al usuario.",
    problem:
      "Llevar el registro de entrenamientos de forma manual dificulta ver el progreso y mantener la constancia.",
    objective:
      "Brindar una aplicación que permita gestionar y seguir los entrenamientos, almacenando la información del usuario.",
    features: [
      "Gestión de entrenamientos.",
      "Seguimiento del progreso.",
      "Almacenamiento de información con Firebase y SQLite.",
      "Funcionalidades orientadas al usuario.",
    ],
    tech: ["Kotlin", "Firebase", "SQLite"],
    links: { github: "", demo: "" },
    images: [],
    mockup: "fitness",
    visual: "fitness",
    accent: "#22d3ee",
  },
  {
    slug: "vida-plus",
    title: "Vida+",
    shortTitle: "Vida+",
    category: "Sistema de gestión",
    summary:
      "Sistema de gestión farmacéutica que permite administrar información y operaciones mediante funcionalidades CRUD.",
    problem:
      "La administración de la información de una farmacia requiere un registro ordenado y confiable de sus datos y operaciones.",
    objective:
      "Desarrollar un sistema que permita administrar la información y las operaciones de una farmacia de forma centralizada.",
    features: [
      "Alta, consulta, modificación y baja de registros (CRUD).",
      "Administración de información y operaciones farmacéuticas.",
      "API desarrollada con Node.js y Express.",
      "Persistencia de datos con SQLite.",
    ],
    tech: ["Node.js", "Express", "SQLite"],
    links: { github: "", demo: "" },
    images: [],
    mockup: "pharma",
    visual: "pharma",
    accent: "#34d399",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
