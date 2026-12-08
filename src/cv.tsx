import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './cv.css'
import { certificates, contact, education, experience, profile, projects, softSkills, stack } from './content'

// Solo en el CV: así no viaja en el JavaScript de la web principal.
const phone = '+593 96 349 5763'
const host =(url: string) => url.replace(/^https?:\/\/(www\.)?/, '')

function CV() {
  return (
    <main className="page">
      <header>
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="contact">
          {profile.location} · {phone} · <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <br />
          <a href={contact.linkedin}>{host(contact.linkedin)}</a> · <a href={contact.github}>{host(contact.github)}</a>
        </p>
      </header>
      <p className="summary">{profile.summary}</p>

      <h2>Experiencia profesional</h2>
      {experience.map((job) => (
        <section key={job.company} className="item">
          <div className="row">
            <strong>
              {job.role} · {job.company}
            </strong>
            <span>{job.place}</span>
          </div>
          <div className="row sub">
            <span>{job.stack.join(', ')}</span>
            <em>{job.period}</em>
          </div>
          <ul>
            {job.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      ))}

      <h2>Proyectos</h2>
      <ul className="projects">
        {projects.map((p) => (
          <li key={p.name}>
            <strong>{p.name}</strong> ({p.tagline}): {p.stack.join(', ')}.{' '}
            {p.demo && <a href={p.demo}>{host(p.demo)}</a>}
          </li>
        ))}
      </ul>

      <h2>Educación</h2>
      {education.map((e) => (
        <div key={e.school} className="row edu">
          <span>
            <strong>{e.school}</strong> · {e.degree}
          </span>
          <em>{e.period}</em>
        </div>
      ))}

      <h2>Habilidades</h2>
      <p>
        <strong>Técnicas:</strong> {stack.map((s) => s.label).join(', ')}, Firebase Cloud Functions, Vitest, Playwright,
        Turborepo.
      </p>
      <p>
        <strong>Personales:</strong> {softSkills.join(', ')}.
      </p>
      <p>
        <strong>Certificados:</strong>{' '}
        {certificates.map((c) => (
          <a key={c.url} href={c.url}>
            {c.label}
          </a>
        ))}
      </p>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CV />
  </StrictMode>,
)
