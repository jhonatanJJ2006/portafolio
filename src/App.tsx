import { useEffect, useRef, useState, type ReactNode } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import {
  MotionConfig,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import {
  aiTools,
  contact,
  education,
  experience,
  profile,
  projects,
  services,
  stackRows,
  terminal,
  type Tech,
  type Project,
} from './content'

const ease = [0.22, 1, 0.36, 1] as const
const spring = { stiffness: 120, damping: 18, mass: 0.6 }
const pad = (n: number) => String(n).padStart(2, '0')

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}

function useSmoothScroll() {
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 })
    return () => lenis.destroy()
  }, [reduce])
}

/* ---------- Texto ---------- */

// Letras que suben desde una máscara, cuando entran en pantalla.
function SplitText({ text, delay = 0, grad }: { text: string; delay?: number; grad?: boolean }) {
  return (
    <motion.span
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      transition={{ staggerChildren: 0.045, delayChildren: delay }}
    >
      <span className="sr-only">{text}</span>
      {/* Palabra por palabra: los espacios reales permiten cortar línea entre palabras. */}
      {text.split(' ').map((word, w) => (
        <span key={w} aria-hidden>
          {w > 0 && ' '}
          <span className="inline-block whitespace-nowrap">
            {word.split('').map((c, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                {/* background-clip:text no atraviesa letras animadas: cada letra lleva su trozo del degradado. */}
                <motion.span
                  className={grad ? 'text-grad inline-block' : 'inline-block'}
                  style={
                    grad
                      ? { backgroundSize: `${word.length * 100}% 100%`, backgroundPosition: `${word.length > 1 ? (i / (word.length - 1)) * 100 : 0}% 0` }
                      : undefined
                  }
                  variants={{ hidden: { y: '115%', rotate: 8 }, show: { y: 0, rotate: 0, transition: { duration: 0.8, ease } } }}
                >
                  {c}
                </motion.span>
              </span>
            ))}
          </span>
        </span>
      ))}
    </motion.span>
  )
}

// Máquina de escribir. Reserva el espacio del texto completo para no mover la página mientras escribe.
// Escribir texto no es movimiento: corre aunque el sistema pida reducir animaciones.
function Typewriter({ text, speed = 22, delay = 0, className }: { text: string; speed?: number; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView || n >= text.length) return
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? delay + speed : speed)
    return () => clearTimeout(t)
  }, [inView, n, text.length, speed, delay])
  const shown = text.slice(0, n)
  return (
    <span ref={ref} className={`grid ${className ?? ''}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible [grid-area:1/1]">
        {text}
      </span>
      <span aria-hidden className="[grid-area:1/1]">
        {shown}
        <span className="caret ml-0.5 inline-block w-[0.5ch] text-fuchsia-400">▍</span>
      </span>
    </span>
  )
}

function useRotatingTyping(words: string[]) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    const full = !del && text === word
    const empty = del && text === ''
    const t = setTimeout(
      () => {
        if (full) setDel(true)
        else if (empty) {
          setDel(false)
          setI((v) => v + 1)
        } else setText(word.slice(0, text.length + (del ? -1 : 1)))
      },
      full ? 1700 : del ? 35 : 75,
    )
    return () => clearTimeout(t)
  }, [text, del, i, words])
  return text
}

/* ---------- Piezas ---------- */

function Emoji3D({
  src,
  className,
  speed,
  delay,
  progress,
}: {
  src: string
  className: string
  speed: number
  delay: number
  progress: MotionValue<number>
}) {
  const y = useTransform(progress, [0, 1], [speed * 140, -speed * 140])
  return (
    <motion.div style={{ y }} className={`pointer-events-none absolute z-10 ${className}`}>
      <div className="float" style={{ animationDelay: `${delay}s` }}>
        <motion.img
          src={`/img/${src}.webp`}
          alt=""
          width={256}
          height={256}
          loading="lazy"
          draggable={false}
          drag
          dragSnapToOrigin
          dragElastic={0.5}
          whileHover={{ scale: 1.15, rotate: -10 }}
          whileDrag={{ scale: 1.25 }}
          className="pointer-events-auto w-full cursor-grab select-none active:cursor-grabbing"
        />
      </div>
    </motion.div>
  )
}

function Pill({ href, children, variant = 'grad', download }: { href: string; children: ReactNode; variant?: 'grad' | 'ghost' | 'dark'; download?: string }) {
  const external = href.startsWith('http')
  const styles = {
    grad: 'grad text-white',
    ghost: 'border border-current',
    dark: 'bg-zinc-900 text-white',
  }[variant]
  return (
    <motion.a
      href={href}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold tracking-wide uppercase ${styles}`}
    >
      {children}
    </motion.a>
  )
}

function Chip({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <li
      className={`rounded-full border px-3 py-1 text-xs font-semibold ${
        light ? 'border-zinc-300 text-zinc-700' : 'border-white/15 text-zinc-300'
      }`}
    >
      {children}
    </li>
  )
}

function BigTitle({ children, light, id }: { children: string; light?: boolean; id: string }) {
  return (
    <h2
      id={id}
      className={`font-display text-[clamp(2.8rem,9vw,8rem)] leading-[0.9] uppercase ${light ? 'text-zinc-900' : 'text-zinc-100'}`}
    >
      <SplitText text={children} />
    </h2>
  )
}

/* ---------- Secciones ---------- */

function Cursor() {
  const fine = useMedia('(pointer: fine)')
  const reduce = useReducedMotion()
  const x = useSpring(-100, { stiffness: 500, damping: 40 })
  const y = useSpring(-100, { stiffness: 500, damping: 40 })
  const [big, setBig] = useState(false)
  useEffect(() => {
    if (!fine || reduce) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e: PointerEvent) => setBig(!!(e.target as Element).closest?.('a,button,[draggable=false]'))
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
    }
  }, [fine, reduce, x, y])
  if (!fine || reduce) return null
  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      animate={{ scale: big ? 2.6 : 1 }}
      className="pointer-events-none fixed top-0 left-0 z-[100] -mt-3 -ml-3 h-6 w-6 rounded-full border-2 border-white mix-blend-difference"
    />
  )
}

function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 300)
  })
  const links = [
    ['sobre-mi', 'Sobre mí'],
    ['experiencia', 'Experiencia'],
    ['proyectos', 'Proyectos'],
    ['ia', 'IA'],
  ]
  return (
    <motion.header
      animate={{ y: hidden ? '-110%' : 0 }}
      transition={{ duration: 0.35, ease }}
      className="fixed inset-x-0 top-0 z-50 bg-ink/85"
    >
      <nav aria-label="Principal" className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4">
        <a href="#inicio" className="font-display text-lg text-white">
          JJ<span className="text-fuchsia-400">.</span>
        </a>
        <ul className="hidden gap-8 text-xs font-bold tracking-widest text-zinc-300 uppercase md:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="transition-colors hover:text-white">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <Pill href="#contacto">Contáctame</Pill>
      </nav>
    </motion.header>
  )
}

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-60%'])
  const avatarY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const avatarScale = useTransform(scrollYProgress, [0, 1], [1, 0.88])
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotY = useSpring(useTransform(mx, [-1, 1], [-12, 12]), spring)
  const rotX = useSpring(useTransform(my, [-1, 1], [8, -8]), spring)
  const shift = useSpring(useTransform(mx, [-1, 1], [-24, 24]), spring)
  const textShift = useSpring(useTransform(mx, [-1, 1], [18, -18]), spring)
  const role = useRotatingTyping(profile.roles)

  return (
    <section
      ref={ref}
      id="inicio"
      onPointerMove={(e) => {
        mx.set((e.clientX / window.innerWidth) * 2 - 1)
        my.set((e.clientY / window.innerHeight) * 2 - 1)
      }}
      className="dots relative h-svh min-h-[600px] overflow-hidden"
    >
      <motion.h1
        style={{ y: textY, x: textShift }}
        className="absolute inset-x-0 top-[17vh] px-2 text-center font-display text-[clamp(3.4rem,8.6vw,11rem)] leading-[0.88] text-zinc-100 uppercase sm:top-[15vh]"
      >
        <SplitText text="Hi, I'm" delay={0.15} />
        <br className="sm:hidden" />
        <span className="hidden sm:inline"> </span>
        <SplitText text="Jhonatan" delay={0.45} grad />
      </motion.h1>

      <motion.div style={{ y: avatarY, scale: avatarScale }} className="absolute inset-x-0 bottom-0 z-10 mx-auto w-[min(96vw,64svh,680px)]">
        <motion.div initial={{ opacity: 0, y: 140 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 1.1, ease }}>
          <motion.div style={{ rotateX: rotX, rotateY: rotY, x: shift, transformPerspective: 1000 }} className="relative">
            <img
              src="/img/avatar.webp"
              alt="Avatar 3D de Jhonatan saludando"
              width={900}
              height={900}
              fetchPriority="high"
              draggable={false}
              className="w-full select-none"
            />
            {/* La mano es otra capa: gira desde el antebrazo para saludar. */}
            <img
              src="/img/avatar-mano.webp"
              alt=""
              width={900}
              height={900}
              draggable={false}
              className="hand-wave absolute inset-0 w-full select-none"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <div aria-hidden className="absolute inset-x-0 bottom-0 z-20 h-48 bg-gradient-to-t from-ink via-ink/80 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8, ease }}
        className="absolute inset-x-0 bottom-0 z-30 mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 pb-8 text-center md:flex-row md:items-end md:justify-between md:text-left"
      >
        <div className="max-w-xs">
          <p className="h-7 font-mono text-lg text-white" aria-label={profile.role}>
            {role}
            <span className="caret text-fuchsia-400">▍</span>
          </p>
          <p className="mt-1 text-sm text-zinc-300">
            <Typewriter delay={1500} speed={28} text={`Construyo productos reales con React, TypeScript y Firebase · ${profile.location}`} />
          </p>
        </div>
        <div className="flex gap-3">
          <Pill href="#proyectos">Ver proyectos</Pill>
          <span className="text-white">
            <Pill href="/cv.pdf" variant="ghost" download="CV-Jhonatan-Jara.pdf">
              Descargar CV
            </Pill>
          </span>
        </div>
      </motion.div>
    </section>
  )
}

function MarqueeRow({ items, reverse }: { items: Tech[]; reverse?: boolean }) {
  // La lista va dos veces seguidas para que el bucle no tenga salto; la copia es invisible para lectores de pantalla.
  // La duración sale de la cantidad de tecnologías para que las dos filas avancen a ritmo parecido.
  return (
    <ul className={`marquee flex w-max ${reverse ? 'marquee-rev' : ''}`} style={{ animationDuration: `${items.length * 3}s` }}>
      {[...items, ...items].map((s, i) => (
        <li key={i} aria-hidden={i >= items.length} className="mr-14 flex items-center gap-3">
          {s.slug ? (
            <img src={`https://skillicons.dev/icons?i=${s.slug}`} alt="" width={36} height={36} loading="lazy" />
          ) : (
            <span aria-hidden className="grad grid h-9 w-9 place-items-center rounded-lg font-display text-sm text-white">
              {s.label[0]}
            </span>
          )}
          <span className="font-display text-xl whitespace-nowrap text-zinc-200 uppercase">{s.label}</span>
        </li>
      ))}
    </ul>
  )
}

function Marquee() {
  return (
    <section aria-label="Tecnologías que uso" className="fade-x space-y-6 overflow-hidden border-y border-white/10 py-8">
      {/* Fila 1 de izquierda a derecha, fila 2 de derecha a izquierda. */}
      <MarqueeRow items={stackRows[0]} reverse />
      <MarqueeRow items={stackRows[1]} />
    </section>
  )
}

function BrowserShot({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl ${className ?? ''}`}>
      <div aria-hidden className="flex gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </div>
      <img src={src} alt={alt} width={1280} height={800} loading="lazy" decoding="async" className="w-full" />
    </figure>
  )
}

function Showcase() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [38, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.78, 1])
  const y = useTransform(scrollYProgress, [0, 1], [140, 0])
  return (
    <section ref={ref} aria-label="Vitrina de proyectos" className="px-4 py-24 [perspective:1400px] sm:px-6">
      <motion.div style={{ rotateX, scale, y }} className="mx-auto grid max-w-6xl grid-cols-3 gap-4">
        <BrowserShot src="/img/runcity.webp" alt="Runcity, app de running" className="col-span-3 sm:col-span-2" />
        <figure className="row-span-2 hidden self-center overflow-hidden rounded-[2rem] border-4 border-zinc-800 shadow-2xl sm:block">
          <img src="/img/runcity-movil.webp" alt="Runcity en el celular" width={390} height={844} loading="lazy" className="w-full" />
        </figure>
        <BrowserShot src="/img/defensa.webp" alt="Presentación animada de una defensa de tesis" className="col-span-3 sm:col-span-2" />
      </motion.div>
    </section>
  )
}

function About() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: fill } = useScroll({ target: ref, offset: ['start 80%', 'start 15%'] })
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const clip = useTransform(fill, [0, 1], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'])
  return (
    <section id="sobre-mi" ref={ref} aria-labelledby="sobre-mi-t" className="relative overflow-hidden px-5 py-32">
      <Emoji3D src="laptop" progress={pass} speed={0.8} delay={0} className="top-16 left-[6%] w-24 sm:w-32" />
      <Emoji3D src="heart" progress={pass} speed={1.3} delay={1.2} className="top-1/3 right-[7%] w-20 sm:w-28" />
      <Emoji3D src="rocket" progress={pass} speed={0.5} delay={0.6} className="bottom-24 left-[10%] hidden w-28 sm:block" />
      <Emoji3D src="puzzle" progress={pass} speed={1} delay={2} className="right-[14%] bottom-16 w-16 sm:w-24" />

      <h2 id="sobre-mi-t" className="relative mx-auto w-fit font-display text-[clamp(3.2rem,13vw,12rem)] leading-none uppercase">
        <span className="text-outline text-zinc-600">Sobre mí</span>
        <motion.span aria-hidden style={{ clipPath: clip }} className="text-grad absolute inset-0">
          Sobre mí
        </motion.span>
      </h2>

      <div className="relative z-20 mx-auto mt-12 max-w-2xl space-y-6 text-center text-lg leading-relaxed text-zinc-200 sm:text-xl">
        {profile.about.map((p) => (
          <Typewriter key={p} text={p} speed={14} />
        ))}
      </div>

      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.12 }}
        className="relative z-20 mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-4"
      >
        {education.map((e) => (
          <motion.li
            key={e.school}
            variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
            className="rounded-2xl border border-white/10 bg-zinc-900 px-5 py-4 text-left"
          >
            <p className="font-bold text-white">{e.degree}</p>
            <p className="text-sm text-zinc-400">{e.school}</p>
            <p className="mt-1 font-mono text-xs text-fuchsia-300">{e.period}</p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}

function LightPanel({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 25%'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1])
  const y = useTransform(scrollYProgress, [0, 1], [80, 0])
  return (
    <motion.section
      id={id}
      ref={ref}
      aria-labelledby={label}
      style={{ scale, y }}
      className="relative z-10 mx-2 rounded-[2.5rem] bg-paper px-5 py-24 text-zinc-900 sm:mx-4 sm:px-10"
    >
      {children}
    </motion.section>
  )
}

function Row({ index, children }: { index: number; children: ReactNode }) {
  return (
    <motion.li
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      className="group relative grid gap-4 py-8 sm:grid-cols-[7rem_1fr]"
    >
      <motion.span
        aria-hidden
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1, ease } } }}
        className="absolute inset-x-0 top-0 h-px origin-left bg-zinc-900"
      />
      <motion.span
        variants={{ hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}
        className="font-display text-5xl text-zinc-900 transition-colors group-hover:text-fuchsia-600"
      >
        {pad(index + 1)}
      </motion.span>
      <motion.div variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.1, ease } } }}>
        {children}
      </motion.div>
    </motion.li>
  )
}

function ServicesAndExperience() {
  return (
    <LightPanel id="experiencia" label="hago-t">
      <div className="mx-auto max-w-6xl">
        <BigTitle id="hago-t" light>
          Lo que hago
        </BigTitle>
        <ol className="mt-10">
          {services.map((s, i) => (
            <Row key={s.title} index={i}>
              <h3 className="font-display text-2xl uppercase sm:text-3xl">{s.title}</h3>
              <p className="mt-2 max-w-2xl text-zinc-700">{s.text}</p>
            </Row>
          ))}
        </ol>

        <div className="mt-24">
          <BigTitle id="exp-t" light>
            Experiencia
          </BigTitle>
        </div>
        <ol className="mt-10">
          {experience.map((job, i) => (
            <Row key={job.company} index={i}>
              <p className="font-mono text-sm font-semibold text-fuchsia-700">{job.period}</p>
              <h3 className="mt-1 font-display text-2xl uppercase sm:text-3xl">{job.role}</h3>
              <p className="font-semibold text-zinc-700">
                {job.company} · {job.place}
              </p>
              <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-zinc-700 marker:text-fuchsia-600">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologías">
                {job.stack.map((s) => (
                  <Chip key={s} light>
                    {s}
                  </Chip>
                ))}
              </ul>
            </Row>
          ))}
        </ol>
      </div>
    </LightPanel>
  )
}

function Cover({ project }: { project: Project }) {
  // Portada dibujada para proyectos sin captura pública.
  return (
    <div
      className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-white/10"
      style={{ background: `radial-gradient(circle at 30% 20%, ${project.accent}55, transparent 55%), radial-gradient(circle at 80% 90%, ${project.accent}33, transparent 50%), #111` }}
    >
      <div aria-hidden className="absolute inset-0 grid grid-cols-6 gap-3 p-6 opacity-40">
        {Array.from({ length: 18 }, (_, i) => (
          <span
            key={i}
            className="rounded-xl"
            style={{ background: `linear-gradient(160deg, ${project.accent}${i % 3 ? '66' : 'aa'}, transparent)`, transform: `translateY(${(i % 4) * 6}px)` }}
          />
        ))}
      </div>
      <p className="relative font-display text-5xl text-white uppercase drop-shadow-lg sm:text-7xl">{project.name}</p>
    </div>
  )
}

function ProjectCard({ project, i, n, progress, stacked }: { project: Project; i: number; n: number; progress: MotionValue<number>; stacked: boolean }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05])
  return (
    <div className={stacked ? 'sticky flex h-[88svh] items-start' : 'mb-6'} style={stacked ? { top: `calc(5.5rem + ${i * 1.6}rem)` } : undefined}>
      <motion.article
        style={stacked ? { scale, transformOrigin: 'top center' } : undefined}
        className="group w-full rounded-[2rem] border border-white/10 bg-zinc-950 p-5 shadow-[0_-20px_60px_rgba(0,0,0,0.6)] sm:p-8"
      >
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-5">
            <span className="font-display text-5xl" style={{ color: project.accent }}>
              {pad(i + 1)}
            </span>
            <div>
              <h3 className="font-display text-2xl text-white uppercase sm:text-3xl">{project.name}</h3>
              <p className="text-sm text-zinc-400">{project.tagline}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-white">
            {project.demo && (
              <Pill href={project.demo} variant="ghost">
                Ver en vivo<span className="sr-only"> {project.name}</span>
              </Pill>
            )}
            {project.code && (
              <Pill href={project.code} variant="ghost">
                Código<span className="sr-only"> de {project.name}</span>
              </Pill>
            )}
            {project.status && <span className="self-center text-xs text-zinc-400">{project.status}</span>}
          </div>
        </header>
        <div className="mt-6 grid items-center gap-6 lg:grid-cols-[2fr_3fr]">
          <div>
            <p className="leading-relaxed text-zinc-300">{project.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías">
              {project.stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </ul>
          </div>
          <div className="relative transition-transform duration-500 group-hover:scale-[1.02]">
            {project.image ? <BrowserShot src={project.image} alt={`Captura de ${project.name}`} /> : <Cover project={project} />}
            {project.mobileImage && (
              <img
                src={project.mobileImage}
                alt=""
                width={390}
                height={844}
                loading="lazy"
                className="absolute -right-2 -bottom-6 hidden w-[22%] rounded-2xl border-4 border-zinc-800 shadow-2xl sm:block"
              />
            )}
          </div>
        </div>
      </motion.article>
    </div>
  )
}

function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const stacked = useMedia('(min-width: 768px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section id="proyectos" aria-labelledby="proy-t" className="px-3 pt-32 pb-16 sm:px-6">
      <div className="mx-auto mb-12 max-w-6xl">
        <BigTitle id="proy-t">Proyectos</BigTitle>
      </div>
      <div ref={ref} className="mx-auto max-w-6xl">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} i={i} n={projects.length} progress={scrollYProgress} stacked={stacked} />
        ))}
      </div>
    </section>
  )
}

function Terminal() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-80px' })
  const [line, setLine] = useState(0)
  const [ch, setCh] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (line >= terminal.length) {
      const t = setTimeout(() => {
        setLine(0)
        setCh(0)
      }, 4000)
      return () => clearTimeout(t)
    }
    const cur = terminal[line]
    const t =
      cur.kind === 'cmd' && ch < cur.text.length
        ? setTimeout(() => setCh((v) => v + 1), 40)
        : setTimeout(() => {
            setLine((v) => v + 1)
            setCh(0)
          }, cur.kind === 'cmd' ? 450 : 420)
    return () => clearTimeout(t)
  }, [inView, line, ch])

  const done = line
  const color = { cmd: 'text-white', out: 'text-zinc-400', ok: 'text-emerald-400' }
  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d12] shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-rose-400" />
        <span className="h-3 w-3 rounded-full bg-amber-400" />
        <span className="h-3 w-3 rounded-full bg-emerald-400" />
        <span className="ml-3 font-mono text-xs text-zinc-500">claude — portafolio</span>
      </div>
      <pre className="sr-only">{terminal.map((l) => (l.kind === 'cmd' ? `> ${l.text}` : l.text)).join('\n')}</pre>
      <div aria-hidden className="h-80 space-y-1.5 overflow-hidden p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        {terminal.slice(0, done).map((l, i) => (
          <p key={i} className={color[l.kind]}>
            {l.kind === 'cmd' && <span className="text-fuchsia-400">❯ </span>}
            {l.text}
          </p>
        ))}
        {line < terminal.length && terminal[line].kind === 'cmd' && (
          <p className="text-white">
            <span className="text-fuchsia-400">❯ </span>
            {terminal[line].text.slice(0, ch)}
            <span className="caret">▍</span>
          </p>
        )}
      </div>
    </div>
  )
}

function AI() {
  return (
    <section id="ia" aria-labelledby="ia-t" className="px-5 py-32">
      <div className="mx-auto max-w-6xl">
        <BigTitle id="ia-t">IA en mi flujo</BigTitle>
        <p className="mt-6 max-w-2xl text-lg text-zinc-300">
          <Typewriter
            speed={16}
            text="Programo con Claude Code como copiloto: yo decido qué construir y reviso cada cambio; la IA acelera la exploración del código, las pruebas y la documentación."
          />
        </p>
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Terminal />
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            transition={{ staggerChildren: 0.08 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {aiTools.map((t) => (
              <motion.li
                key={t.name}
                variants={{ hidden: { opacity: 0, y: 30, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1 } }}
                whileHover={{ y: -6 }}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect()
                  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
                  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
                }}
                className="spot group rounded-2xl border border-white/10 bg-zinc-900/70 p-5"
              >
                <img
                  src={`/img/${t.icon}.webp`}
                  alt=""
                  width={256}
                  height={256}
                  loading="lazy"
                  className="h-12 w-12 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12"
                />
                <h3 className="mt-3 font-display text-lg text-white uppercase">{t.name}</h3>
                <p className="mt-1 text-sm text-zinc-400">{t.text}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(contact.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <motion.section
      id="contacto"
      ref={ref}
      aria-labelledby="contacto-t"
      className="relative mx-2 overflow-hidden rounded-[2.5rem] bg-paper px-5 py-28 text-zinc-900 sm:mx-4 sm:px-10"
    >
      <Emoji3D src="bolt" progress={scrollYProgress} speed={0.9} delay={0.4} className="top-10 right-[6%] w-16 sm:w-28" />
      <Emoji3D src="sparkles" progress={scrollYProgress} speed={0.6} delay={1.4} className="right-[12%] bottom-16 hidden w-24 sm:block" />
      <div className="relative z-20 mx-auto max-w-6xl">
        <h2 id="contacto-t" className="font-display text-[clamp(3rem,11vw,10rem)] leading-[0.88] uppercase">
          <SplitText text="Hablemos" />
        </h2>
        <p className="mt-6 max-w-xl text-lg text-zinc-700">
          <Typewriter speed={20} text="¿Tienes una vacante o un proyecto? Escríbeme y te respondo pronto." />
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <motion.a
            href={`mailto:${contact.email}`}
            whileHover={{ scale: 1.03 }}
            className="font-display text-xl underline decoration-fuchsia-500 decoration-4 underline-offset-8 sm:text-4xl"
          >
            {contact.email.split('@')[0]}@<wbr />
            {contact.email.split('@')[1]}
          </motion.a>
          <button
            type="button"
            onClick={copy}
            className="rounded-full border border-zinc-900 px-4 py-2 text-sm font-bold uppercase transition-colors hover:bg-zinc-900 hover:text-white"
          >
            {copied ? '¡Copiado!' : 'Copiar'}
          </button>
          <span aria-live="polite" className="sr-only">
            {copied ? 'Email copiado' : ''}
          </span>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Pill href={contact.linkedin} variant="dark">
            LinkedIn ↗︎
          </Pill>
          <Pill href={contact.github} variant="dark">
            GitHub ↗︎
          </Pill>
          <Pill href="/cv.pdf" variant="grad" download="CV-Jhonatan-Jara.pdf">
            Descargar CV
          </Pill>
        </div>
      </div>
    </motion.section>
  )
}

const footerColors = ['#ff4fd8', '#8b5cf6', '#ff9f43', '#22d3ee', '#a3e635', '#f43f5e', '#facc15', '#38bdf8']
const footerShapes = ['rounded-full', 'rounded-[30%]', 'rounded-[45%_45%_12%_12%]', 'rounded-[12%]']

function Footer() {
  return (
    <footer className="overflow-hidden px-4 pt-24 pb-10">
      <motion.p
        aria-label="Jhonatan"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.07 }}
        className="mx-auto flex max-w-6xl justify-center gap-[1vw]"
      >
        {'JHONATAN'.split('').map((c, i) => (
          // Capas: entrada / arrastre / hover (motion) › ola continua (CSS) › forma con la letra.
          <motion.span
            key={i}
            aria-hidden
            variants={{
              hidden: { y: -260, rotate: i % 2 ? 140 : -140, scale: 0.4, opacity: 0 },
              show: { y: 0, rotate: 0, scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 260, damping: 11 } },
            }}
            whileHover={{ y: -34, rotate: i % 2 ? 360 : -360, scale: 1.12, transition: { type: 'spring', stiffness: 220, damping: 14 } }}
            whileTap={{ scaleX: 1.3, scaleY: 0.7 }}
            drag
            dragSnapToOrigin
            dragElastic={0.8}
            dragTransition={{ bounceStiffness: 400, bounceDamping: 12 }}
            className="w-[11vw] max-w-32 cursor-grab touch-none active:cursor-grabbing"
          >
            <span className="bob block" style={{ animationDelay: `${i * 0.14}s` }}>
              <span
                className={`grid aspect-square place-items-center font-display text-[7vw] text-ink shadow-[inset_0_-8px_0_rgba(0,0,0,0.18)] select-none lg:text-7xl ${footerShapes[i % footerShapes.length]}`}
                style={{ background: footerColors[i % footerColors.length] }}
              >
                {c}
              </span>
            </span>
          </motion.span>
        ))}
      </motion.p>
      <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-zinc-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} · Hecho con React, Vite, Motion y Claude Code
        </p>
        <p>Avatar generado con IA · Emojis 3D: Microsoft Fluent (MIT)</p>
      </div>
    </footer>
  )
}

export default function App() {
  useSmoothScroll()
  const { scrollYProgress } = useScroll()
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="grad fixed inset-x-0 top-0 z-[60] h-1 origin-left"
      />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Showcase />
        <About />
        <ServicesAndExperience />
        <Projects />
        <AI />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
