import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { contact, education, experience, profile, projects, stack, type Project } from './content'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
}
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </motion.div>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <h2 id={`${id}-title`} className="mb-12 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          <span className="text-emerald-400">/</span> {title}
        </h2>
      </Reveal>
      {children}
    </section>
  )
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
      {children}
    </li>
  )
}

function useTyping(words: string[]) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const word = words[i % words.length]
    const done = !deleting && text === word
    const empty = deleting && text === ''
    const delay = done ? 1600 : deleting ? 40 : 80
    const t = setTimeout(() => {
      if (done) setDeleting(true)
      else if (empty) {
        setDeleting(false)
        setI((n) => n + 1)
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, i, words, reduce])

  return reduce ? words[0] : text
}

function Nav() {
  const links = [
    ['sobre-mi', 'Sobre mí'],
    ['experiencia', 'Experiencia'],
    ['proyectos', 'Proyectos'],
    ['stack', 'Stack'],
    ['contacto', 'Contacto'],
  ]
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/60 bg-zinc-950/70 backdrop-blur"
    >
      <nav aria-label="Principal" className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#inicio" className="font-mono text-sm font-semibold text-white">
          jj<span className="text-emerald-400">.dev</span>
        </a>
        <ul className="hidden gap-6 text-sm text-zinc-300 sm:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="transition-colors hover:text-emerald-400">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}

function Hero() {
  const typed = useTyping(profile.roles)
  return (
    <section id="inicio" className="relative flex min-h-svh items-center overflow-hidden px-6">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-emerald-500/25 blur-3xl"
          animate={{ x: [0, 80, 0], y: [0, 60, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/20 blur-3xl"
          animate={{ x: [0, -70, 0], y: [0, -50, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,#09090b_75%)]" />
      </div>

      <motion.div
        className="relative mx-auto w-full max-w-5xl"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={fadeUp} className="mb-4 font-mono text-sm text-emerald-400">
          Hola, soy
        </motion.p>
        <motion.h1 variants={fadeUp} className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
          {profile.shortName}
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-4 h-10 font-mono text-2xl text-zinc-300 sm:text-3xl"
          aria-label={profile.role}
        >
          {typed}
          <span aria-hidden className="ml-1 inline-block w-3 animate-pulse text-emerald-400">
            ▍
          </span>
        </motion.p>
        <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
          {profile.summary}
        </motion.p>
        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
          <motion.a
            href="#proyectos"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-zinc-950"
          >
            Ver proyectos
          </motion.a>
          <motion.a
            href="/cv.pdf"
            download="CV-Jhonatan-Jara.pdf"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-lg border border-zinc-600 px-6 py-3 font-semibold text-white hover:border-emerald-400"
          >
            Descargar CV
          </motion.a>
        </motion.div>
        <motion.p variants={fadeUp} className="mt-8 text-sm text-zinc-400">
          📍 {profile.location}
        </motion.p>
      </motion.div>
    </section>
  )
}

function About() {
  return (
    <Section id="sobre-mi" title="Sobre mí">
      <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
        <Reveal className="space-y-4 text-lg leading-relaxed text-zinc-300">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal className="space-y-4">
          {education.map((e) => (
            <div key={e.school} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
              <p className="font-semibold text-white">{e.degree}</p>
              <p className="text-sm text-zinc-300">{e.school}</p>
              <p className="mt-1 font-mono text-xs text-emerald-400">{e.period}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}

function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 50%'] })
  return (
    <Section id="experiencia" title="Experiencia">
      <ol ref={ref} className="relative ml-3 space-y-14 pl-8">
        <span aria-hidden className="absolute top-0 left-0 h-full w-px bg-zinc-800" />
        <motion.span
          aria-hidden
          style={{ scaleY: scrollYProgress }}
          className="absolute top-0 left-0 h-full w-px origin-top bg-gradient-to-b from-emerald-400 to-cyan-400"
        />
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <motion.span
              aria-hidden
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="absolute top-1.5 -left-[2.4rem] h-4 w-4 rounded-full border-2 border-emerald-400 bg-zinc-950"
            />
            <Reveal>
              <p className="font-mono text-sm text-emerald-400">{job.period}</p>
              <h3 className="mt-1 text-xl font-semibold text-white">{job.role}</h3>
              <p className="text-zinc-300">
                {job.company} · {job.place}
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-zinc-300 marker:text-emerald-400">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologías">
                {job.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(y, [0, 1], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 })

  return (
    <motion.article
      variants={fadeUp}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left) / r.width)
        y.set((e.clientY - r.top) / r.height)
      }}
      onPointerLeave={() => {
        x.set(0.5)
        y.set(0.5)
      }}
      whileHover={{ y: -6 }}
      className="group flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition-colors hover:border-emerald-400/60"
    >
      <p className="font-mono text-xs text-emerald-400">{project.tagline}</p>
      <h3 className="mt-2 text-2xl font-bold text-white">{project.name}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-zinc-300">{project.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías">
        {project.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
            Ver en vivo ↗︎<span className="sr-only"> {project.name}</span>
          </a>
        )}
        {project.code && (
          <a href={project.code} target="_blank" rel="noreferrer" className="text-zinc-200 hover:underline">
            Código ↗︎<span className="sr-only"> de {project.name}</span>
          </a>
        )}
        {project.status && <span className="font-normal text-zinc-400">{project.status}</span>}
      </div>
    </motion.article>
  )
}

function Projects() {
  return (
    <Section id="proyectos" title="Proyectos">
      <motion.div
        className="grid gap-6 md:grid-cols-2"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </motion.div>
    </Section>
  )
}

function Stack() {
  return (
    <Section id="stack" title="Stack">
      <motion.ul
        className="grid grid-cols-3 gap-6 sm:grid-cols-6"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        {stack.map((s) => (
          <motion.li
            key={s.slug}
            variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1 } }}
            whileHover={{ y: -6, rotate: -4 }}
            className="flex flex-col items-center gap-2"
          >
            <img src={`https://skillicons.dev/icons?i=${s.slug}`} alt="" width={56} height={56} loading="lazy" />
            <span className="text-xs text-zinc-300">{s.label}</span>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(contact.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <Section id="contacto" title="Contacto">
      <Reveal className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-8 sm:p-12">
        <p className="max-w-xl text-2xl font-semibold text-white">
          ¿Buscas un desarrollador full stack? Escríbeme y conversamos.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={`mailto:${contact.email}`} className="rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-zinc-950">
            {contact.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="rounded-lg border border-zinc-600 px-4 py-3 text-sm text-white hover:border-emerald-400"
          >
            {copied ? '¡Copiado!' : 'Copiar email'}
          </button>
          <span aria-live="polite" className="sr-only">
            {copied ? 'Email copiado' : ''}
          </span>
        </div>
        <div className="mt-6 flex gap-6 text-sm font-semibold">
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="text-zinc-200 hover:text-emerald-400">
            LinkedIn ↗︎
          </a>
          <a href={contact.github} target="_blank" rel="noreferrer" className="text-zinc-200 hover:text-emerald-400">
            GitHub ↗︎
          </a>
        </div>
      </Reveal>
    </Section>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-emerald-400 to-cyan-400"
      />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Stack />
        <Contact />
      </main>
      <footer className="border-t border-zinc-800 py-8 text-center text-sm text-zinc-400">
        © {new Date().getFullYear()} {profile.name} · Hecho con React, Vite y Motion
      </footer>
    </MotionConfig>
  )
}
