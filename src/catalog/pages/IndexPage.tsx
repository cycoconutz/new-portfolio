import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { publicWorks } from '../data/projects'
import { TransitionLink } from '../components/TransitionLink'
import { useSignalSweep } from '../../motion/SignalSweep'
import { gsap } from '../../motion/gsap'
import { EMAIL } from '../../site'

export function IndexPage() {
  const { phase } = useSignalSweep()
  const location = useLocation()
  const sweepArrival = Boolean((location.state as { sweep?: boolean } | null)?.sweep)

  // Tiles plug in only when the home page's signal sweep brought us here.
  useEffect(() => {
    if (!sweepArrival || phase !== 'reveal') return
    const tiles = gsap.utils.toArray<HTMLElement>('.tile')
    if (!tiles.length) return
    const tween = gsap.fromTo(
      tiles,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.3,
        stagger: 0.035,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      },
    )
    return () => {
      tween.kill()
    }
  }, [sweepArrival, phase])

  // Display numbers follow the order the Reviewer sees, so the ports read
  // 01..08 even when a retired entry keeps its stored index.
  return (
    <main className="index-page">
      <div className="wrap">
        <header className="index-head">
          <h1 className="sec-title index-title" tabIndex={-1}>
            work_catalog
            <span className="caret" aria-hidden="true" />
          </h1>
          <p className="index-lede">
            {publicWorks.length} pieces of work, each with its own design. Pick one.
          </p>
        </header>

        <section className="tile-grid" aria-label="Work">
          {publicWorks.map((work, position) => {
            const display = String(position + 1).padStart(2, '0')
            return (
              <TransitionLink
                key={work.slug}
                to={`/work/${work.slug}`}
                transition={{ wipe: work.wipe, theme: work.theme }}
                className="tile"
                dataTheme={work.theme}
              >
                <span className="tile-screw tl" aria-hidden="true" />
                <span className="tile-screw tr" aria-hidden="true" />

                <span className="tile-top">
                  <span className="tile-port">OUT {display}</span>
                  <span className="tile-led" aria-hidden="true" />
                  <span className={`tile-tag${work.featured ? ' is-featured' : ''}`}>
                    {work.featured ? 'featured' : work.tag}
                  </span>
                </span>

                <span className="tile-shot">
                  <img
                    src={work.shot}
                    width={work.shotSize[0]}
                    height={work.shotSize[1]}
                    alt={`${work.name} screenshot`}
                    loading="lazy"
                  />
                </span>

                <span className="tile-body">
                  <h2 className="tile-name">{work.name}</h2>
                  <span className="tile-tagline">{work.tagline}</span>
                  <ul className="tile-tech">
                    {work.tech.slice(0, 4).map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </span>
              </TransitionLink>
            )
          })}
        </section>

        <footer className="index-foot">
          <div className="foot">
            <span>&copy; 2026 JOHN YATES</span>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </footer>
      </div>
    </main>
  )
}
