import { Navigate, useParams } from 'react-router-dom'
import { findWork, publicWorks } from '../data/projects'
import { TransitionLink } from '../components/TransitionLink'

export function WorkPage() {
  const { slug } = useParams()
  const work = findWork(slug)

  // Anything outside the public set (including the retired entries) goes back
  // to the Catalog index.
  if (!work) return <Navigate to="/work" replace />

  const index = publicWorks.findIndex((entry) => entry.slug === work.slug)
  const previous = publicWorks[(index - 1 + publicWorks.length) % publicWorks.length]
  const next = publicWorks[(index + 1) % publicWorks.length]

  return (
    <main className="project-page" data-project={work.slug}>
      <div className="flourish" aria-hidden="true" />

      <header className="project-hero">
        <p className="eyebrow">
          {work.tag} / {work.year}
        </p>
        <h1 className="project-name" tabIndex={-1}>
          {work.name}
        </h1>
        <p className="project-tagline">{work.tagline}</p>

        <ul className="tech-list">
          {work.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-actions">
          {work.links.map((link) => (
            <a
              key={link.href}
              className={`action action-${link.kind}`}
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </header>

      {(() => {
        const live = work.links.find((link) => link.kind === 'live')
        if (!live) return null
        return (
          <a
            className="project-shot"
            href={live.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${work.name} live demo`}
          >
            <img
              src={work.shot}
              width={work.shotSize[0]}
              height={work.shotSize[1]}
              alt={`${work.name} homepage`}
            />
            <span className="shot-label">Open live demo ↗</span>
          </a>
        )
      })()}

      <section className="project-body">
        <div className="project-copy">
          <p className="section-kicker">Overview</p>
          <p className="project-description">{work.description}</p>
        </div>

        <aside className="project-meta">
          <div className="meta-row">
            <span>Role</span>
            <strong>{work.role}</strong>
          </div>
          <div className="meta-row">
            <span>Year</span>
            <strong>{work.year}</strong>
          </div>
        </aside>
      </section>

      {work.proof && (
        <section className="project-proof">
          <p className="section-kicker">Proof</p>
          <ul>
            {work.proof.map((item) => (
              <li key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="project-highlights">
        <p className="section-kicker">Highlights</p>
        <ul>
          {work.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </section>

      <nav className="project-pager" aria-label="More work">
        <TransitionLink
          to={`/work/${previous.slug}`}
          transition={{ wipe: previous.wipe, theme: previous.theme }}
          className="next-project"
        >
          <span className="next-label">Previous work</span>
          <strong className="next-name">{previous.name}</strong>
        </TransitionLink>
        <TransitionLink
          to={`/work/${next.slug}`}
          transition={{ wipe: next.wipe, theme: next.theme }}
          className="next-project"
        >
          <span className="next-label">Next work</span>
          <strong className="next-name">{next.name}</strong>
        </TransitionLink>
      </nav>
    </main>
  )
}
