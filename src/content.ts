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
  },
  {
    name: 'vestiAI',
    tagline: 'Clóset virtual con IA',
    description:
      'Digitaliza tus prendas, organiza el guardarropa, genera outfits con IA y planifica qué ponerte con un calendario. Backend con arquitectura DDD.',
    stack: ['Next.js', 'Convex', 'Better Auth', 'Turborepo', 'TypeScript'],
    status: 'En desarrollo · código privado',
  },
  {
    name: 'Pelis',
    tagline: 'Plataforma de streaming',
    description:
      'Películas, series, anime y TV en vivo, con cuentas, inicio de sesión con Google y pagos de suscripción.',
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'Stripe', 'Better Auth'],
    demo: 'https://pelis-original.vercel.app',
    code: 'https://github.com/jhonatanJJ2006/pelis-original',
  },
  {
    name: 'Defensa animada',
    tagline: 'Presentación web para una tesis',
    description:
      'Diapositivas animadas en el navegador: navegación con teclado o control remoto, notas del orador sincronizadas en otra ventana, índice y recorrido guiado.',
    stack: ['TypeScript', 'HTML', 'CSS', 'Vercel'],
    demo: 'https://kekis.vercel.app',
  },
]

// Slugs de skillicons.dev (el mismo servicio del README de GitHub).
export const stack: { slug: string; label: string }[] = [
  { slug: 'react', label: 'React' },
  { slug: 'ts', label: 'TypeScript' },
  { slug: 'js', label: 'JavaScript' },
  { slug: 'nextjs', label: 'Next.js' },
  { slug: 'vite', label: 'Vite' },
  { slug: 'tailwind', label: 'Tailwind' },
  { slug: 'firebase', label: 'Firebase' },
  { slug: 'supabase', label: 'Supabase' },
  { slug: 'postgres', label: 'PostgreSQL' },
  { slug: 'prisma', label: 'Prisma' },
  { slug: 'kotlin', label: 'Kotlin' },
  { slug: 'androidstudio', label: 'Android' },
  { slug: 'java', label: 'Java' },
  { slug: 'php', label: 'PHP' },
  { slug: 'mysql', label: 'MySQL' },
  { slug: 'python', label: 'Python' },
  { slug: 'git', label: 'Git' },
  { slug: 'vercel', label: 'Vercel' },
]

export const education = [
  { school: 'Universidad Técnica Particular de Loja (UTPL)', degree: 'Ingeniería en Computación', period: '2024 – Actualidad' },
  { school: 'U. E. Fiscomisional Daniel Álvarez Burneo', degree: 'Bachillerato General Unificado', period: '2018 – 2023' },
]

export const softSkills = ['Autoaprendizaje', 'Orientación a soluciones', 'Trabajo en equipo', 'Resolución de problemas']

export const certificates = [
  { label: 'Certificado Udemy', url: 'https://udemy-certificate.s3.amazonaws.com/pdf/UC-3077d583-e59a-47a7-a15f-9c825ba5fef9.pdf' },
]
