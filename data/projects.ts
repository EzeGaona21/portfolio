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
 *    Con `cover: "concept"` se prioriza el mockup aunque haya capturas.
 *  - status / roadmap: estado del desarrollo y etapas planificadas
 *    (se muestran separadas de las funcionalidades implementadas).
 *  - El orden del array define el orden en la página.
 */

export type ProjectVisual = "analytics" | "neural" | "fitness" | "pharma" | "sports";
export type ProjectMockupKind = "analytics" | "fitness" | "pharma" | "sports";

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
  /** Portada preferida. Por defecto: captura real si existe. */
  cover?: "screenshot" | "concept";
  /** Estado del desarrollo (ej. "Fase 1 · En desarrollo"). */
  status?: string;
  /** Funcionalidades planificadas, todavía no implementadas. */
  roadmap?: string[];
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
    images: [
      {
        src: "/projects/nexora-portada.png",
        alt: "Landing de Nexora: gestión de ventas para comercios",
        width: 1352,
        height: 641,
      },
      {
        src: "/projects/nexora-dashboard.png",
        alt: "Dashboard con facturación, ventas, ticket promedio y margen (comercio de demostración)",
        width: 1352,
        height: 641,
      },
      {
        src: "/projects/nexora-asistente-ia.png",
        alt: "NEXORA AI: asistente que consulta ventas, stock y gastos antes de responder",
        width: 1352,
        height: 641,
      },
      {
        src: "/projects/nexora-predicciones.png",
        alt: "Predicciones de ventas con rango probable y precisión medida",
        width: 1352,
        height: 641,
      },
      {
        src: "/projects/nexora-dia-comercio.png",
        alt: "Sección “Un día en tu comercio”: ventas del día, stock y últimas ventas",
        width: 1352,
        height: 641,
      },
    ],
    visual: "neural",
    accent: "#8b5cf6",
    featured: true,
  },
  {
    slug: "canchahub",
    title: "CanchaHub",
    shortTitle: "CanchaHub",
    category: "Plataforma web · Deportes",
    summary:
      "Plataforma para encontrar y reservar canchas de fútbol y pádel, armar partidos e invitar jugadores. La primera fase incluye el inicio, el buscador de canchas con filtros y la autenticación.",
    problem:
      "Encontrar una cancha disponible y completar un partido suele depender de llamadas, mensajes y grupos dispersos, sin una forma simple de comparar opciones por zona, precio, horario o comodidades.",
    objective:
      "Centralizar en una sola plataforma la búsqueda y reserva de canchas y la organización de partidos con otros jugadores.",
    features: [
      "Inicio con buscador por deporte, barrio o ciudad, fecha y horario.",
      "Buscador de canchas con filtros por deporte, precio máximo por hora, tipo de cancha, comodidades (techada, iluminación, vestuarios, estacionamiento) y puntuación mínima.",
      "Ordenamiento por recomendadas, más cercanas, más baratas y mejor puntuadas.",
      "Vista previa de partidos disponibles con nivel, cupos y jugadores faltantes; complejos destacados y canchas cercanas.",
      "Formularios de ingreso y registro con validación (React Hook Form + Zod).",
      "Diseño responsive con navegación inferior en móvil, modo claro/oscuro y estados de carga.",
      "Dataset de demostración: complejos, canchas, jugadores y partidos.",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "React Hook Form",
      "Zod",
      "TanStack Query",
      "Supabase (en integración)",
    ],
    status: "Fase 1 · En desarrollo",
    roadmap: [
      "Conexión de autenticación con Supabase Auth.",
      "Página de complejo con galería y reseñas.",
      "Sistema de horarios y flujo de reserva.",
      "Creación y detalle de partidos con jugadores.",
      "Perfil de usuario, reputación y dashboard personal.",
      "Panel de administración de complejos con estadísticas.",
      "Notificaciones.",
    ],
    links: { github: "", demo: "" },
    images: [
      {
        src: "/projects/canchahub-inicio.png",
        alt: "Inicio de CanchaHub con el buscador de canchas",
        width: 1352,
        height: 641,
      },
      {
        src: "/projects/canchahub-partidos.png",
        alt: "Partidos disponibles con nivel, cupos y precio por jugador (datos de demostración)",
        width: 1352,
        height: 641,
      },
    ],
    mockup: "sports",
    cover: "concept",
    visual: "sports",
    accent: "#6d7bff",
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
