import { Link } from 'react-router-dom'
import { RESUME_HREF } from '../../site'

// The same bar as the home page, with "work" lit. Section links go back to the
// home page at the matching anchor (a real document link, so the browser's own
// hash scroll does the landing). The Resume stays one click away.
const ITEMS = ['about', 'skills', 'experience', 'projects', 'work', 'contact']

export function CatalogNav() {
  return (
    <header className="topbar catalog-topbar">
      <div className="wrap">
        <nav className="catalog-nav" aria-label="Primary">
          <Link to="/" className="brand">
            <span className="led" aria-hidden="true" /> JOHN YATES
          </Link>

          <ul className="nav-links">
            {ITEMS.map((item) =>
              item === 'work' ? (
                <li key={item}>
                  <Link to="/work" aria-current="true">
                    work
                  </Link>
                </li>
              ) : (
                <li key={item}>
                  <a href={`/#${item}`}>{item}</a>
                </li>
              ),
            )}
          </ul>

          <a className="nav-resume" href={RESUME_HREF}>
            resume <span aria-hidden="true">&#8595;</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
