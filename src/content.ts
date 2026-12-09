// Única fuente de verdad: la leen el sitio (App.tsx) y el CV (cv.tsx).

export const profile = {
  name: 'Jhonatan Alexander Jara',
  shortName: 'Jhonatan Jara',
  role: 'Full Stack Developer',
  roles: ['Full Stack Developer', 'React + TypeScript', 'Firebase y Cloud Functions', 'Android con Kotlin'],
  location: 'Loja, Ecuador',
  summary:
    'Desarrollador full stack con experiencia en una plataforma SaaS en producción con React, TypeScript y Firebase. ' +
    'Construyo de punta a punta: interfaces, Cloud Functions, facturación electrónica, pruebas y despliegue. ' +
    'Estudiante de Ingeniería en Computación en la UTPL.',
  about: [
    'Hoy trabajo en una plataforma SaaS de pedidos para restaurantes que usan cocinas, meseros, cajeros y dueños todos los días. Ahí aprendí a cuidar los detalles que importan en producción: dinero, facturas y datos que no se pueden perder.',
    'Fuera del trabajo construyo mis propios productos: una app de running con GPS para Android y web, un clóset virtual con IA y una plataforma de streaming. Me gusta aprender construyendo cosas reales.',
  ],
}

export const contact = {
  email: '2jhonatanjara2@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jhonatanstackdev',
  github: 'https://github.com/jhonatanJJ2006',
}

export type Experience = {
  role: string
  company: string
  period: string
  place: string
  bullets: string[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    role: 'Full Stack Developer',
    company: 'Plataforma SaaS de pedidos para restaurantes',
    period: 'Jun 2026 – Actualidad',
    place: 'Ecuador',
    bullets: [
      'Desarrollo módulos del panel de administración y de la app de meseros en React 19 + TypeScript con Feature-Sliced Design: cerca de 480 pull requests mergeados.',
      'Facturación electrónica con el SRI de Ecuador: emisión de facturas al cobrar, listado de comprobantes y exportación para la declaración, con Cloud Functions de Firebase.',
      'Caja y sesiones de efectivo, edición y cobro de pedidos, y onboarding de nuevos restaurantes.',
      'Pruebas unitarias con Vitest y end-to-end con Playwright sobre emuladores de Firebase, en un monorepo pnpm + Turborepo con revisión de código en cada PR.',
    ],
    stack: ['React', 'TypeScript', 'Firebase', 'Cloud Functions', 'Firestore', 'Vitest', 'Playwright', 'Turborepo'],
  },
  {
    role: 'Desarrollador Web',
    company: 'Det Computers',
    period: '2024',
    place: 'Loja, Ecuador',
    bullets: [
      'Diseñé y construí un sitio web completo: autenticación, páginas de contenido, modelos 3D interactivos, contacto, cursos y revistas con compra y suscripción.',
      'Carrito de compras con PayPal, transferencia bancaria y tarjeta de crédito, y una sección de podcasts para publicar y gestionar audio.',
      'Mejoré el rendimiento web aplicando buenas prácticas y monitoreo.',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'SCSS'],
  },
]

export type Project = {
  name: string
  tagline: string
  description: string
  stack: string[]
  demo?: string
  code?: string
  status?: string
  // Captura real (public/img). Sin captura se dibuja una portada con `accent`.
  image?: string
  mobileImage?: string
  accent: string
}

export const projects: Project[] = [
  {
    name: 'Runcity',
    tagline: 'App de running con GPS',
    description:
      'Para corredores ecuatorianos: graba y dibuja rutas, feed social, clubes, eventos grupales y seguimiento en vivo de la ubicación. App Android nativa y web en un mismo monorepo.',
    stack: ['Kotlin', 'Jetpack Compose', 'React', 'TypeScript', 'Supabase', 'Google Maps'],
    demo: 'https://gacelas.vercel.app',
    code: 'https://github.com/jhonatanJJ2006/Gacelas',
    image: '/img/runcity.webp',
    mobileImage: '/img/runcity-movil.webp',
    accent: '#a855f7',
  },
  {
    name: 'vestiAI',
    tagline: 'Clóset virtual con IA',
    description:
      'Digitaliza tus prendas, organiza el guardarropa, genera outfits con IA y planifica qué ponerte con un calendario. Backend con arquitectura DDD.',
    stack: ['Next.js', 'Convex', 'Better Auth', 'Turborepo', 'TypeScript'],
    status: 'En desarrollo · código privado',
    accent: '#f472b6',
  },
  {
    name: 'Pelis',
    tagline: 'Plataforma de streaming',
    description:
      'Películas, series, anime y TV en vivo, con cuentas, inicio de sesión con Google y pagos de suscripción.',
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'Stripe', 'Better Auth'],
    // Sin demo: el catálogo de producción sale vacío ahora mismo.
    code: 'https://github.com/jhonatanJJ2006/pelis-original',
    accent: '#38bdf8',
  },
  {
    name: 'Defensa animada',
    tagline: 'Presentación web para una tesis',
    description:
      'Diapositivas animadas en el navegador: navegación con teclado o control remoto, notas del orador sincronizadas en otra ventana, índice y recorrido guiado.',
    stack: ['TypeScript', 'HTML', 'CSS', 'Vercel'],
    demo: 'https://kekis.vercel.app',
    image: '/img/defensa.webp',
    accent: '#f59e0b',
  },
]

export const services = [
  { title: 'Frontend', text: 'Interfaces en React + TypeScript accesibles, rápidas y con animaciones que se sienten bien.' },
  { title: 'Backend y nube', text: 'Firebase, Cloud Functions, Firestore, Supabase y PostgreSQL con Prisma.' },
  { title: 'Facturación electrónica', text: 'Emisión de comprobantes con el SRI de Ecuador integrada al cobro.' },
  { title: 'Apps móviles', text: 'Android nativo con Kotlin y Jetpack Compose, GPS y mapas en vivo.' },
  { title: 'Pruebas y calidad', text: 'Vitest, Playwright y revisión de código en cada pull request.' },
]

// Herramientas de IA que uso en el día a día.
export const aiTools = [
  { name: 'Claude Code', text: 'Agente de programación dentro de VS Code: lee el repo, edita, corre pruebas y abre PRs.', icon: 'robot' },
  { name: 'Subagentes', text: 'Exploración del código, planes y revisiones en paralelo para tareas grandes.', icon: 'rocket' },
  { name: 'Skills', text: 'Flujos reutilizables: code review, QA en el navegador, deploy y documentación.', icon: 'puzzle' },
  { name: 'MCP · Figma', text: 'Del diseño al código y de vuelta: leo frames, genero imágenes y componentes.', icon: 'sparkles' },
  { name: 'MCP · ClickUp', text: 'Tickets, estados y comentarios conectados al trabajo en cada rama.', icon: 'gear' },
  { name: 'Playwright', text: 'Pruebas end-to-end y capturas automáticas para validar cada cambio.', icon: 'bolt' },
]

// Sesión de ejemplo que se escribe sola en la terminal de la sección de IA.
export const terminal = [
  { kind: 'cmd', text: 'claude' },
  { kind: 'out', text: '✻ Claude Code listo en ~/portafolio' },
  { kind: 'cmd', text: 'agrega pruebas e2e al flujo de cobro y corre la suite' },
  { kind: 'out', text: '● Explorando 14 archivos del flujo de cobro…' },
  { kind: 'out', text: '● Escribiendo cobro.spec.ts (6 casos)' },
  { kind: 'out', text: '● npm run test:e2e' },
  { kind: 'ok', text: '✓ 6 passed (12.4s)' },
  { kind: 'cmd', text: 'abre el PR con capturas' },
  { kind: 'ok', text: '✓ PR listo para revisión' },
] as const

// Slugs de skillicons.dev (el mismo servicio del README de GitHub). Sin slug = no hay ícono.
// Dos filas sin tecnologías repetidas entre ellas: frontend y móvil / backend, datos y herramientas.
export type Tech = { slug?: string; label: string }
export const stackRows: [Tech[], Tech[]] = [
  [
    { slug: 'react', label: 'React' },
    { slug: 'ts', label: 'TypeScript' },
    { slug: 'js', label: 'JavaScript' },
    { slug: 'nextjs', label: 'Next.js' },
    { slug: 'vite', label: 'Vite' },
    { slug: 'tailwind', label: 'Tailwind' },
    { slug: 'sass', label: 'Sass' },
    { slug: 'html', label: 'HTML' },
    { slug: 'css', label: 'CSS' },
    { slug: 'kotlin', label: 'Kotlin' },
    { label: 'Jetpack Compose' },
    { slug: 'androidstudio', label: 'Android' },
    { slug: 'figma', label: 'Figma' },
    { label: 'Motion' },
  ],
  [
    { slug: 'nodejs', label: 'Node.js' },
    { slug: 'firebase', label: 'Firebase' },
    { slug: 'supabase', label: 'Supabase' },
    { label: 'Convex' },
    { slug: 'postgres', label: 'PostgreSQL' },
    { slug: 'prisma', label: 'Prisma' },
    { slug: 'mysql', label: 'MySQL' },
    { slug: 'sqlite', label: 'SQLite' },
    { slug: 'php', label: 'PHP' },
    { slug: 'java', label: 'Java' },
    { slug: 'python', label: 'Python' },
    { label: 'Stripe' },
    { slug: 'docker', label: 'Docker' },
    { slug: 'vitest', label: 'Vitest' },
    { slug: 'jest', label: 'Jest' },
    { label: 'Playwright' },
    { label: 'Turborepo' },
    { slug: 'pnpm', label: 'pnpm' },
    { slug: 'git', label: 'Git' },
    { slug: 'github', label: 'GitHub' },
    { slug: 'githubactions', label: 'GitHub Actions' },
    { slug: 'vercel', label: 'Vercel' },
  ],
]
export const stack: Tech[] = stackRows.flat()

export const education = [
  { school: 'Universidad Técnica Particular de Loja (UTPL)', degree: 'Ingeniería en Computación', period: '2024 – Actualidad' },
  { school: 'U. E. Fiscomisional Daniel Álvarez Burneo', degree: 'Bachillerato General Unificado', period: '2018 – 2023' },
]

export const softSkills = ['Autoaprendizaje', 'Orientación a soluciones', 'Trabajo en equipo', 'Resolución de problemas']

export const certificates = [
  { label: 'Certificado Udemy', url: 'https://udemy-certificate.s3.amazonaws.com/pdf/UC-3077d583-e59a-47a7-a15f-9c825ba5fef9.pdf' },
]
