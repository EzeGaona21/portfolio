/**
 * ─────────────────────────────────────────────────────────────
 *  DATOS PERSONALES — archivo central de configuración
 * ─────────────────────────────────────────────────────────────
 *  Todo lo que aparece en el sitio sobre vos sale de acá.
 *  Los campos vacíos ("") se ocultan automáticamente en la UI:
 *  nunca se muestra un enlace o botón que no funcione.
 */

export type Availability = {
  /** true = muestra el indicador verde "disponible". */
  open: boolean;
  /** Texto del indicador. */
  label: string;
};

export const site = {
  name: "Ezequiel Gaona",
  firstName: "Ezequiel",
  lastName: "Gaona",
  role: "Software Developer",
  tagline:
    "Desarrollo soluciones digitales, aplicaciones y experiencias tecnológicas.",
  shortBio:
    "Desarrollador de software orientado al desarrollo de aplicaciones, soluciones digitales, automatización y análisis de datos.",

  location: {
    city: "Posadas",
    region: "Misiones",
    country: "Argentina",
    short: "Posadas, Argentina",
    full: "Posadas, Misiones, Argentina",
  },

  availability: {
    open: true,
    label: "Disponible para nuevas oportunidades",
  } satisfies Availability as Availability,

  /** Enlaces de contacto. Un campo vacío ("") oculta su botón. */
  links: {
    email: "ezequielleonardogaona@gmail.com" as string,
    linkedin: "https://linkedin.com/in/ezequielgaona" as string,
    github: "https://github.com/EzeGaona21" as string,
  },

  /** Currículum descargable (archivo en /public/cv). Dejar href en "" para ocultarlo. */
  cv: {
    href: "/cv/CV-Ezequiel-Gaona.pdf" as string,
    fileName: "CV-Ezequiel-Gaona-Desarrollador-Junior.pdf",
    updated: "Diciembre 2026",
  },

  /** Foto de perfil (archivo en /public/profile). */
  photo: {
    src: "/profile/ezequiel-gaona.webp",
    alt: "Foto de Ezequiel Gaona",
    width: 900,
    height: 1125,
  },

  /**
   * URL pública del sitio (para SEO, Open Graph y sitemap).
   * Se toma de NEXT_PUBLIC_SITE_URL; en Vercel se usa el dominio de producción automáticamente.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  seo: {
    title: "Ezequiel Gaona — Software Developer",
    description:
      "Portfolio de Ezequiel Gaona, desarrollador de software en Posadas, Argentina. Aplicaciones, soluciones digitales, automatización, análisis de datos e inteligencia artificial.",
    keywords: [
      "Ezequiel Gaona",
      "Software Developer",
      "Desarrollador de software",
      "Posadas",
      "Misiones",
      "Argentina",
      "Next.js",
      "Python",
      "Análisis de datos",
      "Automatización",
      "Inteligencia artificial",
    ],
  },
} as const;

export const about = {
  paragraphs: [
    "Soy Ezequiel Gaona, Técnico en Programación e Innovación Tecnológica, interesado en crear soluciones tecnológicas que resuelvan problemas reales.",
    "Me gusta trabajar en proyectos que combinan programación, análisis de datos, automatización e inteligencia artificial.",
    "Busco seguir creciendo profesionalmente y participar en equipos donde pueda aportar ideas, aprender y desarrollar soluciones de impacto.",
  ],
  /** Áreas de interés (texto libre, no implica nivel de dominio). */
  interests: [
    "Desarrollo de software",
    "Backend y frontend",
    "Inteligencia artificial",
    "Ciencia y análisis de datos",
    "Automatización de procesos",
    "Soluciones para empresas y PyMEs",
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "A2" },
    { name: "Portugués", level: "Básico" },
  ],
} as const;
