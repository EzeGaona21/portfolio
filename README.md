# Ezequiel Gaona — Portfolio

Portfolio profesional de **Ezequiel Gaona**, Software Developer (Posadas, Misiones, Argentina).
Estética *Dark Digital Experience*: fondo oscuro, acentos azul eléctrico / violeta / cian, glassmorphism moderado y un núcleo holográfico 3D interactivo.

## Stack

| Área | Tecnología |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components, Turbopack) |
| UI | React 19 · TypeScript · Tailwind CSS v4 |
| Animación | Motion (`motion/react`) |
| 3D | Three.js · React Three Fiber · drei |
| Iconos | lucide-react (+ SVG oficiales de GitHub/LinkedIn) |
| Formulario | Zod (validación compartida cliente/servidor) · Resend |

> **GSAP no se incluyó**: Motion cubre las animaciones de scroll, parallax y entrada sin sumar otra librería al bundle.

## Desarrollo

```bash
npm install
npm run dev          # http://localhost:3000
npm run check        # tipos + ESLint + build de producción
```

Requiere Node.js 20.9 o superior.

## Estructura

```
app/                     Rutas (home, /proyectos/[slug], API, OG image, sitemap, robots)
components/sections/     Hero, Sobre mí, Tecnologías, Proyectos, Formación, Contacto
components/ui/           Botones, Reveal, TiltCard, ScrollProgress, etc.
components/3d/           Escena WebGL del Hero + fallback ligero
components/layout/       Navbar, Footer, fondo dinámico
data/                    ⭐ Todo el contenido editable
hooks/                   Sección activa, calidad de escena 3D
lib/                     Utilidades y esquema del formulario
styles/                  Tokens de diseño y estilos globales
public/projects/         Capturas de los proyectos
```

## ✏️ Editar el contenido

Todo el contenido vive en `data/`. **Los campos vacíos se ocultan automáticamente**: nunca se muestran botones ni enlaces que no funcionen.

| Archivo | Qué contiene |
| --- | --- |
| `data/site.ts` | Nombre, rol, ubicación, **indicador de disponibilidad**, enlaces (email, LinkedIn, GitHub), SEO, texto "Sobre mí" |
| `data/projects.ts` | Proyectos: descripción, problema, objetivo, funcionalidades, tecnologías, enlaces y capturas |
| `data/skills.ts` | Tecnologías por categoría. `level` es opcional y solo se muestra si lo definís |
| `data/education.ts` | Formación y cursos. `institution`, `period` y `credentialUrl` son opcionales |

### Pendiente de completar

- [ ] `data/site.ts` → `links.email`: email público de contacto.
- [ ] `data/site.ts` → `links.github`: URL de tu perfil de GitHub.
- [ ] `data/projects.ts` → `links.github` de cada proyecto (si el repo es público).
- [ ] `data/projects.ts` → `links.demo` de los proyectos que tengan demo (hoy solo Nexora).
- [ ] `data/projects.ts` → `images`: capturas reales (ver abajo). Mientras tanto se usa una ilustración generativa.
- [ ] Revisar los textos de *problema*, *objetivo* y *funcionalidades* de cada proyecto (están redactados a partir de las descripciones; ajustalos a la realidad de cada uno).
- [ ] `data/education.ts` → instituciones, períodos y credenciales de los cursos, si querés mostrarlos.

### Agregar capturas de un proyecto

1. Guardá las imágenes en `public/projects/` (idealmente `.webp`, 1600 px de ancho).
2. Agregalas en `data/projects.ts`:

```ts
images: [
  { src: "/projects/nexora-dashboard.webp", alt: "Panel principal de Nexora", width: 1600, height: 1000 },
],
```

La primera imagen pasa a ser la portada de la tarjeta y todas aparecen en la galería **"Capturas reales"** del detalle.

### Mockups conceptuales vs. capturas reales

Análisis PyMEs, GymPro y Vida+ tienen **mockups conceptuales** (`mockup` en `data/projects.ts`, componentes en `components/mockups/`), dibujados en SVG con datos de ejemplo. Para que nunca se confundan con capturas:

- Cada mockup lleva incrustada la marca **"MOCKUP CONCEPTUAL · DATOS DE EJEMPLO"**.
- Las tarjetas y la página de detalle muestran el badge **"Concepto visual"** y la leyenda *"No es una captura de la aplicación"*.
- Las capturas auténticas van solo en `images` y se rotulan **"Captura real"**.

Prioridad de portada: captura real → mockup conceptual → ilustración abstracta. Al cargar capturas reales, la portada cambia sola; el mockup se puede quitar borrando el campo `mockup`.

## 📬 Formulario de contacto (Resend)

El formulario valida en cliente y servidor y envía por email con [Resend](https://resend.com).
**Si no está configurado responde con un error claro: nunca simula un envío exitoso.**

1. Creá una cuenta en https://resend.com y generá una API key (*API Keys → Create*).
2. Copiá `.env.example` a `.env.local` y completá:
   ```env
   RESEND_API_KEY=re_xxxxxxxx
   CONTACT_TO_EMAIL=tu-casilla@dominio.com
   ```
3. Remitente (`CONTACT_FROM_EMAIL`):
   - Sin dominio propio: dejalo vacío; se usa `onboarding@resend.dev`, que **solo entrega a la casilla con la que creaste la cuenta de Resend** (usá esa en `CONTACT_TO_EMAIL`).
   - Con dominio propio: verificalo en Resend (*Domains*) y usá por ejemplo `Portfolio <contacto@tudominio.com>`.
4. En Vercel cargá las mismas variables en *Project → Settings → Environment Variables* y volvé a desplegar.

Protecciones incluidas: honeypot anti-spam, límite de 5 envíos cada 10 minutos por IP (best-effort, en memoria) y escape del HTML del mensaje.

## 🧊 Rendimiento y accesibilidad del 3D

- El canvas se carga de forma diferida (`next/dynamic`, sin SSR) y **se pausa** cuando el Hero sale de la pantalla.
- Calidad adaptativa: escena completa en escritorio, simplificada en móvil/tablet, y **fallback CSS sin WebGL** con `prefers-reduced-motion`, modo ahorro de datos, sin WebGL o con hardware limitado.
- `PerformanceMonitor` baja la resolución si caen los FPS.
- Todas las animaciones respetan `prefers-reduced-motion`.

## 🚀 Deploy en Vercel

### Opción A — desde GitHub (recomendada)

```bash
git remote add origin https://github.com/<tu-usuario>/<repo>.git
git push -u origin main
```

Después en https://vercel.com/new → *Import Git Repository* → elegí el repo → *Deploy*.
Vercel detecta Next.js automáticamente; no hace falta configuración extra. Cada `git push` vuelve a desplegar.

### Opción B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel            # preview
vercel --prod     # producción
```

### Después del primer deploy

- Cargá las variables del formulario (ver arriba).
- Si usás dominio propio, definí `NEXT_PUBLIC_SITE_URL=https://tudominio.com` para SEO y Open Graph.
