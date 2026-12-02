import { Link, useLocation } from 'react-router-dom'
import { publicWorks } from '../data/projects'
import { wipeNames } from '../transitions/wipes'
import { TransitionLink } from './TransitionLink'

export function TabSpine() {
  const { pathname } = useLocation()
  const activeSlug = pathname.startsWith('/work/') ? pathname.split('/')[2] : ''

  return (
    <nav className="spine" aria-label="Work">
      <TransitionLink
        to="/work"
        transition={{ wipe: 'bloom', theme: 'hub' }}
        className={`spine-brand${activeSlug === '' ? ' is-active' : ''}`}
      >
        <span className="spine-brand-mark">W</span>
        <span className="spine-brand-name">Work Catalog</span>
      </TransitionLink>

      <ol className="spine-list">
        {publicWorks.map((work, position) => (
          <li key={work.slug}>
            <TransitionLink
              to={`/work/${work.slug}`}
              transition={{ wipe: work.wipe, theme: work.theme }}
              className={`spine-item${activeSlug === work.slug ? ' is-active' : ''}`}
            >
              <span className="spine-num">{String(position + 1).padStart(2, '0')}</span>
              <span className="spine-body">
                <span className="spine-name">{work.name}</span>
                <span className="spine-wipe">{wipeNames[work.wipe]}</span>
              </span>
            </TransitionLink>
          </li>
        ))}
      </ol>

      <div className="spine-foot">
        <Link className="spine-link" to="/">
          Portfolio
        </Link>
        <a className="spine-link" href="https://github.com/cycoconutz" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </nav>
  )
}
