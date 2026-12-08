/**
 * ─────────────────────────────────────────────────────────────
 *  TECNOLOGÍAS — archivo central
 * ─────────────────────────────────────────────────────────────
 *  Fuente: CV (public/cv) y proyectos del portfolio. Solo tecnologías verificadas.
 *  - icon: clave de ícono (ver components/ui/TechIcon.tsx, íconos oficiales de Simple Icons).
 *  - description: frase corta que aparece al pasar el mouse.
 *  - usage: texto de la tarjeta que se abre al hacer clic.
 *  - usedIn: proyectos o cursos donde la usaste.
 *  - level: OPCIONAL. Si no lo definís, no se muestra ningún nivel.
 */

export type TechCategoryId = "languages" | "frontend" | "backend" | "databases" | "data-ai" | "tools";

export type TechIconId =
  | "python"
  | "javascript"
  | "typescript"
  | "java"
  | "kotlin"
  | "sql"
  | "nextjs"
  | "react"
  | "tailwind"
  | "html"
  | "css"
  | "nodejs"
  | "express"
  | "fastapi"
  | "sqlalchemy"
  | "springboot"
  | "postgresql"
  | "supabase"
  | "mysql"
  | "sqlite"
  | "firebase"
  | "pandas"
  | "numpy"
  | "scikitlearn"
  | "jupyter"
  | "n8n"
  | "git"
  | "github"
  | "docker"
  | "vercel"
  | "androidstudio"
  | "maven"
  | "googlecloud";

export type Tech = {
  id: string;
  name: string;
  icon: TechIconId;
  category: TechCategoryId;
  description: string;
  usage: string;
  usedIn: string[];
  level?: "Básico" | "Intermedio" | "Avanzado";
};

export const techCategories: { id: TechCategoryId; label: string }[] = [
  { id: "languages", label: "Lenguajes" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "databases", label: "Bases de datos" },
  { id: "data-ai", label: "Datos e IA" },
  { id: "tools", label: "Herramientas y DevOps" },
];

export const technologies: Tech[] = [
  // ── Lenguajes ──
  {
    id: "python",
    name: "Python",
    icon: "python",
    category: "languages",
    description: "Backend, análisis de datos y predicción.",
    usage: "Lo uso para construir APIs con FastAPI, procesar y analizar datos con pandas y entrenar modelos de predicción con scikit-learn.",
    usedIn: ["Análisis de Ventas PyMEs", "Gestor de Tareas", "Curso Python para Ciencia de Datos"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: "javascript",
    category: "languages",
    description: "Lógica web y APIs con Node.js.",
    usage: "Lo uso en el frontend web y en el backend con Node.js y Express.",
    usedIn: ["Vida+"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    icon: "typescript",
    category: "languages",
    description: "Tipado seguro en apps web.",
    usage: "Mi lenguaje principal para aplicaciones con Next.js y React: tipado estático para un código más mantenible.",
    usedIn: ["Nexora", "Análisis de Ventas PyMEs", "CanchaHub", "Vida+", "Este portfolio"],
  },
  {
    id: "java",
    name: "Java",
    icon: "java",
    category: "languages",
    description: "Aplicaciones de escritorio y Spring Boot.",
    usage: "Lo usé en aplicaciones de escritorio con Swing y MySQL, y en un backend con Spring Boot y Spring Security.",
    usedIn: ["iLib", "Login seguro"],
  },
  {
    id: "kotlin",
    name: "Kotlin",
    icon: "kotlin",
    category: "languages",
    description: "Apps Android nativas.",
    usage: "Lo uso para desarrollar aplicaciones Android nativas en Android Studio.",
    usedIn: ["GymPro"],
  },
  {
    id: "sql",
    name: "SQL",
    icon: "sql",
    category: "languages",
    description: "Consultas y modelado de datos.",
    usage: "Lo uso para diseñar tablas, consultar y analizar datos en PostgreSQL, MySQL y SQLite.",
    usedIn: ["Nexora", "Análisis de Ventas PyMEs", "Vida+", "iLib"],
  },

  // ── Frontend ──
  {
    id: "nextjs",
    name: "Next.js",
    icon: "nextjs",
    category: "frontend",
    description: "Apps web completas con React.",
    usage: "Mi framework principal para aplicaciones web: rutas, renderizado en servidor y despliegue en Vercel.",
    usedIn: ["Nexora", "Análisis de Ventas PyMEs", "CanchaHub", "Este portfolio"],
  },
  {
    id: "react",
    name: "React",
    icon: "react",
    category: "frontend",
    description: "Interfaces interactivas por componentes.",
    usage: "Lo uso para construir interfaces con componentes reutilizables, formularios y paneles con gráficos.",
    usedIn: ["Nexora", "Análisis de Ventas PyMEs", "CanchaHub", "Este portfolio"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    icon: "tailwind",
    category: "frontend",
    description: "Diseño responsive y sistemas visuales.",
    usage: "Lo uso para maquetar interfaces responsive y mantener un sistema de diseño consistente.",
    usedIn: ["Nexora", "CanchaHub", "Este portfolio"],
  },
  {
    id: "html",
    name: "HTML",
    icon: "html",
    category: "frontend",
    description: "Estructura semántica de la web.",
    usage: "La base de las interfaces web que desarrollo, con foco en semántica y accesibilidad.",
    usedIn: ["Vida+"],
  },
  {
    id: "css",
    name: "CSS",
    icon: "css",
    category: "frontend",
    description: "Estilos, layout y animaciones.",
    usage: "Lo uso para estilos, layouts responsive y animaciones de interfaz.",
    usedIn: ["Vida+"],
  },

  // ── Backend ──
  {
    id: "nodejs",
    name: "Node.js",
    icon: "nodejs",
    category: "backend",
    description: "Servidores y APIs en JavaScript.",
    usage: "Lo uso para construir APIs REST y lógica de servidor.",
    usedIn: ["Vida+"],
  },
  {
    id: "express",
    name: "Express",
    icon: "express",
    category: "backend",
    description: "APIs REST con Node.js.",
    usage: "Lo usé para la API REST de Vida+: alta, consulta, modificación y baja lógica de productos, con login por roles.",
    usedIn: ["Vida+"],
  },
  {
    id: "fastapi",
    name: "FastAPI",
    icon: "fastapi",
    category: "backend",
    description: "APIs rápidas en Python.",
    usage: "Lo usé para un backend en capas con autenticación JWT y contraseñas cifradas.",
    usedIn: ["Análisis de Ventas PyMEs"],
  },
  {
    id: "sqlalchemy",
    name: "SQLAlchemy",
    icon: "sqlalchemy",
    category: "backend",
    description: "ORM para Python.",
    usage: "Lo usé para modelar y consultar la base de datos desde el backend en Python.",
    usedIn: ["Análisis de Ventas PyMEs"],
  },
  {
    id: "springboot",
    name: "Spring Boot",
    icon: "springboot",
    category: "backend",
    description: "Backend en Java.",
    usage: "Lo usé para un sistema de login seguro con Spring Security y JPA.",
    usedIn: ["Login seguro"],
  },

  // ── Bases de datos ──
  {
    id: "postgresql",
    name: "PostgreSQL",
    icon: "postgresql",
    category: "databases",
    description: "Base de datos relacional.",
    usage: "Lo uso como base de datos principal en sistemas de gestión, directamente o a través de Supabase.",
    usedIn: ["Nexora", "Análisis de Ventas PyMEs"],
  },
  {
    id: "supabase",
    name: "Supabase",
    icon: "supabase",
    category: "databases",
    description: "PostgreSQL, Auth y RLS.",
    usage: "Lo uso como backend gestionado: base de datos PostgreSQL, autenticación y seguridad a nivel de fila (RLS).",
    usedIn: ["Nexora", "CanchaHub"],
  },
  {
    id: "mysql",
    name: "MySQL",
    icon: "mysql",
    category: "databases",
    description: "Base de datos relacional.",
    usage: "La usé en una aplicación de escritorio en Java.",
    usedIn: ["iLib"],
  },
  {
    id: "sqlite",
    name: "SQLite",
    icon: "sqlite",
    category: "databases",
    description: "Base de datos local y liviana.",
    usage: "La uso para persistencia local en apps Android y sistemas livianos.",
    usedIn: ["GymPro", "Vida+", "Gestor de Tareas"],
  },
  {
    id: "firebase",
    name: "Firebase",
    icon: "firebase",
    category: "databases",
    description: "Firestore en apps móviles.",
    usage: "La usé con Firestore en la primera versión de GymPro, antes de migrar a SQLite local.",
    usedIn: ["GymPro (primera versión)"],
  },

  // ── Datos e IA ──
  {
    id: "pandas",
    name: "pandas",
    icon: "pandas",
    category: "data-ai",
    description: "Análisis y limpieza de datos.",
    usage: "Lo uso para limpiar, transformar y analizar datos de ventas.",
    usedIn: ["Análisis de Ventas PyMEs", "Análisis exploratorio de datos"],
  },
  {
    id: "numpy",
    name: "NumPy",
    icon: "numpy",
    category: "data-ai",
    description: "Cálculo numérico.",
    usage: "Lo uso para cálculos numéricos en el análisis estadístico.",
    usedIn: ["Análisis de Ventas PyMEs"],
  },
  {
    id: "scikitlearn",
    name: "scikit-learn",
    icon: "scikitlearn",
    category: "data-ai",
    description: "Modelos de predicción.",
    usage: "Lo usé para predecir ventas y demanda por producto, con alertas antes de que falte stock.",
    usedIn: ["Análisis de Ventas PyMEs"],
  },
  {
    id: "jupyter",
    name: "Jupyter",
    icon: "jupyter",
    category: "data-ai",
    description: "Notebooks de análisis.",
    usage: "Lo uso para análisis exploratorio de datos y visualizaciones con matplotlib.",
    usedIn: ["Análisis exploratorio de datos"],
  },
  {
    id: "n8n",
    name: "n8n",
    icon: "n8n",
    category: "data-ai",
    description: "Automatización de procesos.",
    usage: "Lo uso para automatizar flujos con webhooks y Google Sheets, y para un agente de IA (en desarrollo).",
    usedIn: ["Análisis de Ventas PyMEs", "App Inventor + n8n"],
  },

  // ── Herramientas y DevOps ──
  {
    id: "git",
    name: "Git",
    icon: "git",
    category: "tools",
    description: "Control de versiones.",
    usage: "Lo uso en todos mis proyectos para versionar el código.",
    usedIn: ["Todos mis proyectos"],
  },
  {
    id: "github",
    name: "GitHub",
    icon: "github",
    category: "tools",
    description: "Repositorios y colaboración.",
    usage: "Publico y comparto mis repositorios, como Nexora, Vida+ y GymPro.",
    usedIn: ["Nexora", "Vida+", "GymPro"],
  },
  {
    id: "docker",
    name: "Docker",
    icon: "docker",
    category: "tools",
    description: "Entornos con contenedores.",
    usage: "Lo uso con Docker Compose para levantar los servicios de un proyecto de forma reproducible.",
    usedIn: ["Análisis de Ventas PyMEs"],
  },
  {
    id: "vercel",
    name: "Vercel",
    icon: "vercel",
    category: "tools",
    description: "Despliegue de apps web.",
    usage: "Lo uso para publicar aplicaciones Next.js en producción.",
    usedIn: ["Nexora", "Este portfolio"],
  },
  {
    id: "androidstudio",
    name: "Android Studio",
    icon: "androidstudio",
    category: "tools",
    description: "Entorno para apps Android.",
    usage: "Lo uso para desarrollar y probar aplicaciones Android en Kotlin.",
    usedIn: ["GymPro"],
  },
  {
    id: "maven",
    name: "Maven",
    icon: "maven",
    category: "tools",
    description: "Build de proyectos Java.",
    usage: "Lo uso para gestionar dependencias y compilar proyectos Java.",
    usedIn: ["Login seguro", "iLib"],
  },
  {
    id: "googlecloud",
    name: "Google Cloud",
    icon: "googlecloud",
    category: "tools",
    description: "Configuración de APIs y credenciales.",
    usage: "Uso Google Cloud Console para configurar APIs y credenciales de integraciones.",
    usedIn: ["Integraciones con Google"],
  },
];
