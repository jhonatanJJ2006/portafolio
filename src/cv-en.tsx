// CV en inglés para postulaciones a empresas de EE. UU. Mismo formato que cv.tsx; textos propios en inglés.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './cv.css'
import { contact, stack } from './content'

const phone = '+593 96 349 5763'
const portfolio = 'https://portafolio-plum-two-38.vercel.app'
const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '')

const experience = [
  {
    title: 'Full Stack Developer · Restaurant ordering SaaS platform',
    place: 'Ecuador · Remote',
    stack: 'React, TypeScript, Firebase, Cloud Functions, Firestore, Vitest, Playwright, Turborepo',
    period: 'Jun 2026 – Present',
    bullets: [
      'Build admin dashboard and waiter app modules in React 19 + TypeScript with Feature-Sliced Design: around 480 merged pull requests.',
      "Electronic invoicing with Ecuador's tax authority (SRI): invoices issued at checkout, invoice list and tax-filing export, using Firebase Cloud Functions.",
      'Cash register sessions, order editing and checkout, and onboarding for new restaurants.',
      'Unit tests with Vitest and end-to-end tests with Playwright on Firebase emulators, in a pnpm + Turborepo monorepo with code review on every PR.',
    ],
  },
  {
    title: 'Web Developer · Det Computers',
    place: 'Loja, Ecuador',
    stack: 'PHP, MySQL, JavaScript, SCSS',
    period: '2024',
    bullets: [
      'Designed and built a complete website: authentication, content pages, interactive 3D models, contact, courses and magazines with purchases and subscriptions.',
      'Shopping cart with PayPal, bank transfer and credit card, plus a podcast section to publish and manage audio.',
      'Improved web performance through best practices and monitoring.',
    ],
  },
]

const projects = [
  { name: 'Runcity', what: 'running app with GPS and live location sharing', stack: 'Kotlin, Jetpack Compose, React, TypeScript, Supabase', url: 'https://gacelas.vercel.app' },
  { name: 'vestiAI', what: 'AI-powered virtual closet and outfit planner', stack: 'Next.js, Convex, Better Auth, Turborepo' },
  { name: 'Pelis', what: 'streaming platform with accounts and subscriptions', stack: 'Next.js, PostgreSQL, Prisma, Stripe' },
  { name: 'Animated thesis presentation', what: 'web slides with synced speaker notes', stack: 'TypeScript, HTML, CSS', url: 'https://kekis.vercel.app' },
  { name: 'Portfolio', what: 'interactive, animated personal site', stack: 'React, Vite, Motion', url: portfolio },
]

function CV() {
  return (
    <main className="page">
      <header>
        <h1>Jhonatan Alexander Jara</h1>
        <p className="role">Full Stack Developer</p>
        <p className="contact">
          Loja, Ecuador (GMT-5) · {phone} · <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <br />
          <a href={portfolio}>{host(portfolio)}</a> · <a href={contact.linkedin}>{host(contact.linkedin)}</a> ·{' '}
          <a href={contact.github}>{host(contact.github)}</a>
        </p>
      </header>
      <p className="summary">
        Full stack developer working on a production SaaS platform with React, TypeScript and Firebase. I build end to end:
        user interfaces, Cloud Functions, electronic invoicing, automated tests and deployment. Computer Engineering student at
        UTPL, available for part-time remote work.
      </p>

      <h2>Experience</h2>
      {experience.map((job) => (
        <section key={job.title} className="item">
          <div className="row">
            <strong>{job.title}</strong>
            <span>{job.place}</span>
          </div>
          <div className="row sub">
            <span>{job.stack}</span>
            <em>{job.period}</em>
          </div>
          <ul>
            {job.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      ))}

      <h2>Projects</h2>
      <ul className="projects">
        {projects.map((p) => (
          <li key={p.name}>
            <strong>{p.name}</strong> ({p.what}): {p.stack}. {p.url && <a href={p.url}>{host(p.url)}</a>}
          </li>
        ))}
      </ul>

      <h2>Education</h2>
      <div className="row edu">
        <span>
          <strong>Universidad Técnica Particular de Loja (UTPL)</strong> · Computer Engineering (in progress)
        </span>
        <em>2024 – Present</em>
      </div>
      <div className="row edu">
        <span>
          <strong>U. E. Fiscomisional Daniel Álvarez Burneo</strong> · High School Diploma
        </span>
        <em>2018 – 2023</em>
      </div>

      <h2>Skills</h2>
      <p>
        <strong>Technical:</strong> {stack.map((s) => s.label).join(', ')}, Cloud Functions.
      </p>
      <p>
        <strong>AI-assisted workflow:</strong> Claude Code (agents, skills), MCP integrations (Figma, ClickUp), Playwright.
      </p>
      <p>
        <strong>Soft skills:</strong> Self-learning, problem solving, teamwork, ownership.
      </p>
      <p>
        <strong>Languages:</strong> Spanish (native).
      </p>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CV />
  </StrictMode>,
)
