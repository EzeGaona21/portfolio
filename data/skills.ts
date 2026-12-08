/**
 * ─────────────────────────────────────────────────────────────
 *  TECNOLOGÍAS — archivo central
 * ─────────────────────────────────────────────────────────────
 *  - Solo figuran tecnologías usadas en tus proyectos o cursos.
 *  - `level` es OPCIONAL: si no lo definís, no se muestra ningún nivel.
 *    Valores posibles: "Básico" | "Intermedio" | "Avanzado".
 *  - `usedIn` lista dónde la usaste (se muestra como evidencia).
 */

export type SkillLevel = "Básico" | "Intermedio" | "Avanzado";

export type Skill = {
  name: string;
  level?: SkillLevel;
  usedIn?: string[];
};

export type SkillCategoryIcon = "frontend" | "backend" | "database" | "ai" | "tools";

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  icon: SkillCategoryIcon;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend y Mobile",
    description: "Interfaces web y aplicaciones móviles.",
    icon: "frontend",
    skills: [
      { name: "Next.js", usedIn: ["Nexora", "Análisis de Ventas PyMEs", "CanchaHub"] },
      { name: "Kotlin", usedIn: ["GymPro"] },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs, lógica de negocio y servicios.",
    icon: "backend",
    skills: [
      { name: "Python", usedIn: ["Análisis de Ventas PyMEs"] },
      { name: "FastAPI", usedIn: ["Análisis de Ventas PyMEs"] },
      { name: "Node.js", usedIn: ["Vida+"] },
      { name: "Express", usedIn: ["Vida+"] },
    ],
  },
  {
    id: "databases",
    title: "Bases de datos",
    description: "Persistencia local y en la nube.",
    icon: "database",
    skills: [
      { name: "Supabase", usedIn: ["Análisis de Ventas PyMEs"] },
      { name: "Firebase", usedIn: ["GymPro"] },
      { name: "SQLite", usedIn: ["GymPro", "Vida+"] },
    ],
  },
  {
    id: "ai",
    title: "IA y automatización",
    description: "Análisis de datos, IA aplicada y flujos automatizados.",
    icon: "ai",
    skills: [
      { name: "n8n", usedIn: ["Análisis de Ventas PyMEs"] },
      { name: "IA aplicada", usedIn: ["Nexora", "Análisis de Ventas PyMEs"] },
      { name: "Análisis de datos con Python", usedIn: ["Curso Python para Ciencia de Datos"] },
      { name: "Data Analytics", usedIn: ["Curso Data Analytics"] },
    ],
  },
  {
    id: "tools",
    title: "Herramientas y despliegue",
    description: "Contenedores y publicación de aplicaciones.",
    icon: "tools",
    skills: [
      { name: "Docker", usedIn: ["Análisis de Ventas PyMEs"] },
      { name: "Vercel", usedIn: ["Nexora"] },
    ],
  },
];
