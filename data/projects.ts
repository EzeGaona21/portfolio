/**
 * ─────────────────────────────────────────────────────────────
 *  PROYECTOS — archivo central
 * ─────────────────────────────────────────────────────────────
 *  - links.github / links.demo: dejalos en "" si no existen.
 *    La UI oculta automáticamente los botones vacíos.
 *  - images: SOLO capturas reales de la aplicación, dentro de /public
 *    (ej. "/projects/nexora-1.webp"). Se muestran en la galería "Capturas".
 *  - mockup: ilustración de presentación (components/mockups). Se usa solo
 *    como portada, nunca dentro de la galería de capturas.
 *  - Portada: captura > ilustración de presentación > ilustración abstracta.
 *    Con `cover: "concept"` se prioriza la ilustración aunque haya capturas.
 *  - status / roadmap: estado del desarrollo y etapas planificadas
 *    (se muestran separadas de las funcionalidades implementadas).
 *  - El orden del array define el orden en la página.
 */

export type ProjectVisual = "analytics" | "neural" | "fitness" | "pharma" | "sports" | "construction";
export type ProjectMockupKind = "analytics" | "fitness" | "pharma" | "sports" | "construction";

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
    category: "Datos · IA · Proyecto académico en equipo",
    summary:
      "Plataforma para importar, procesar y analizar la información comercial de PyMEs, con análisis estadístico, panel de KPIs y predicción de ventas y demanda. Proyecto académico en equipo del Taller de Desarrollo (INCADE).",
    problem:
      "Muchas PyMEs registran sus ventas en planillas dispersas y no cuentan con herramientas accesibles para convertir esa información en indicadores claros que ayuden a tomar decisiones.",
    objective:
      "Centralizar la información comercial de una PyME y transformarla en análisis estadístico, indicadores y predicciones que anticipen la demanda.",
    features: [
      "Importación de ventas desde CSV, TXT y JSON, con validación fila por fila y reporte de errores.",
      "Análisis estadístico: ventas por período, productos y clientes destacados, tendencia y estacionalidad.",
      "Panel de KPIs con gráficos.",
      "Predicción de ventas y demanda por producto con scikit-learn, con alertas antes de que falte stock.",
      "Backend en capas con autenticación JWT y contraseñas cifradas.",
      "Agente de IA en n8n (en desarrollo).",
    ],
    tech: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "pandas",
      "NumPy",
      "scikit-learn",
      "Next.js",
      "React",
      "TypeScript",
      "Recharts",
      "Docker Compose",
      "n8n",
    ],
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
    category: "Gestión de ventas · IA · Proyecto personal",
    summary:
      "Sistema de gestión y predicción de ventas para comercios: registra ventas, controla stock y gastos, muestra cuánto se gana realmente y responde consultas mediante un asistente con inteligencia artificial.",
    problem:
      "Los pequeños comercios suelen no saber con claridad qué reponer, qué productos dejan ganancia ni cuánto pueden esperar vender, porque la información de ventas, stock y gastos está dispersa.",
    objective:
      "Reunir ventas, stock y gastos en un solo lugar y convertir esos datos en indicadores, alertas, predicciones y respuestas que ayuden al comerciante en el día a día.",
    features: [
      "Punto de venta con descuento automático de stock y comprobante en PDF.",
      "Control de stock, productos y gastos del comercio.",
      "Dashboard con facturación, ticket promedio, ganancia bruta y margen de rentabilidad.",
      "Reportes exportables a CSV y PDF.",
      "Predicción de ventas a 7, 14 y 30 días (media móvil, estacionalidad y Holt-Winters) y alertas de stock crítico.",
      "NEXORA AI: asistente que responde con datos reales del comercio mediante funciones de solo lectura del backend.",
      "Roles de usuario, autenticación con Supabase (Auth y RLS) y pruebas automatizadas.",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Recharts",
      "Zod",
      "API de modelos de lenguaje",
      "Vercel",
    ],
    links: { github: "https://github.com/EzeGaona21/nexora", demo: "https://nexora-app-ai.vercel.app" },
    images: [
      {
        src: "/projects/nexora-portada.png",
        alt: "Landing de Nexora: gestión de ventas para comercios",
        width: 1352,
        height: 641,
      },
      {
        src: "/projects/nexora-dashboard.png",
        alt: "Dashboard con facturación, ventas, ticket promedio y margen",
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
        alt: "Partidos disponibles con nivel, cupos y precio por jugador",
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
    category: "App Android",
    summary:
      "App Android de rutinas de entrenamiento: registro de usuarios y gestión de rutinas por grupo muscular, con series, repeticiones y descanso.",
    problem:
      "Organizar rutinas en papel o en notas sueltas dificulta saber qué ejercicios, series y descansos corresponden a cada día de entrenamiento.",
    objective:
      "Ofrecer una app simple para que cada usuario organice sus rutinas por grupo muscular y tenga a mano los detalles de cada ejercicio.",
    features: [
      "Registro de usuarios.",
      "Gestión de rutinas por grupo muscular.",
      "Series, repeticiones y tiempos de descanso por ejercicio.",
      "Almacenamiento local con SQLite, migrado desde Firebase (usado en la primera versión).",
    ],
    tech: ["Kotlin", "Android Studio", "SQLite", "Firebase (primera versión)"],
    links: { github: "https://github.com/EzeGaona21/GymProfesional", demo: "" },
    images: [],
    mockup: "fitness",
    visual: "fitness",
    accent: "#22d3ee",
  },
  {
    slug: "vida-plus",
    title: "Vida+",
    shortTitle: "Vida+",
    category: "Sistema de gestión · Proyecto final de Programación Web",
    summary:
      "Sistema de gestión de farmacia con una API REST para administrar productos e inicio de sesión con roles. Proyecto final de Programación Web (INCADE).",
    problem:
      "La administración de la información de una farmacia requiere un registro ordenado y confiable de sus productos, sin perder el historial.",
    objective:
      "Desarrollar un sistema que permita administrar los productos de una farmacia de forma centralizada, con accesos diferenciados por rol.",
    features: [
      "API REST para cargar, consultar, modificar y dar de baja productos.",
      "Baja lógica para conservar el historial.",
      "Inicio de sesión con roles (administrador y empleado).",
      "Diseñado a partir de mi experiencia trabajando en el rubro farmacéutico.",
      "Persistencia de datos con SQLite.",
    ],
    tech: ["Node.js", "Express", "SQLite", "HTML", "CSS", "JavaScript", "TypeScript"],
    links: { github: "https://github.com/EzeGaona21/vida-farmacia-final", demo: "" },
    images: [],
    mockup: "pharma",
    visual: "pharma",
    accent: "#34d399",
  },
  {
    slug: "hammer",
    title: "Hammer",
    shortTitle: "Hammer",
    category: "Sistema de gestión · IA · Proyecto académico",
    summary:
      "Sistema para que los proveedores de materiales de construcción gestionen su negocio, con inteligencia artificial para optimizar y automatizar procesos del día a día.",
    problem:
      "Los proveedores de materiales de construcción manejan muchos productos, clientes y operaciones diarias, y gran parte de ese trabajo suele hacerse de forma manual.",
    objective:
      "Brindar un sistema de gestión para el negocio que incorpore inteligencia artificial para optimizar y automatizar tareas del día a día.",
    features: [
      "Gestión del negocio de un proveedor de materiales de construcción.",
      "Inteligencia artificial aplicada para optimizar y automatizar procesos del día a día.",
    ],
    // ⚠️ COMPLETAR: tecnologías utilizadas (no figuran en el CV).
    tech: [],
    links: { github: "", demo: "" },
    images: [],
    mockup: "construction",
    visual: "construction",
    accent: "#f59e0b",
  },
];

/**
 * ─────────────────────────────────────────────────────────────
 *  OTROS PROYECTOS — tarjetas compactas (datos del CV)
 * ─────────────────────────────────────────────────────────────
 *  visual: ilustración de ejemplo (components/mockups/MiniMockups.tsx).
 *  github: dejalo en "" si el repositorio no es público.
 */
export type OtherProjectVisual = "desktop-app" | "auth" | "tasks" | "notebook" | "automation";

export type OtherProject = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  visual: OtherProjectVisual;
  accent: string;
  github: string;
};

export const otherProjects: OtherProject[] = [
  {
    id: "ilib",
    title: "iLib",
    description: "Aplicación de escritorio desarrollada en Java, con interfaz Swing y base de datos MySQL.",
    tech: ["Java", "MySQL", "Swing"],
    visual: "desktop-app",
    accent: "#f97316",
    github: "",
  },
  {
    id: "login-seguro",
    title: "Login seguro",
    description: "Sistema de autenticación con Spring Boot, Spring Security y persistencia con JPA.",
    tech: ["Spring Boot", "Spring Security", "JPA"],
    visual: "auth",
    accent: "#6db33f",
    github: "",
  },
  {
    id: "gestor-tareas",
    title: "Gestor de Tareas",
    description: "Aplicación de escritorio para organizar tareas, con interfaz en Tkinter y persistencia en SQLite.",
    tech: ["Python", "Tkinter", "SQLite"],
    visual: "tasks",
    accent: "#3b82f6",
    github: "",
  },
  {
    id: "analisis-exploratorio",
    title: "Análisis exploratorio de datos",
    description: "Exploración, limpieza y visualización de datos con pandas y matplotlib en notebooks de Jupyter.",
    tech: ["pandas", "matplotlib", "Jupyter"],
    visual: "notebook",
    accent: "#f37626",
    github: "",
  },
  {
    id: "app-inventor-n8n",
    title: "App Inventor + n8n",
    description: "App móvil hecha con App Inventor que envía datos a flujos de n8n mediante webhooks y los registra en Google Sheets.",
    tech: ["App Inventor", "n8n", "Webhooks", "Google Sheets"],
    visual: "automation",
    accent: "#ff6d5a",
    github: "",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
