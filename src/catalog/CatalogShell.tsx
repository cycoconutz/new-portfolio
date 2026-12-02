import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { findWork, publicWorks } from './data/projects'
import { CatalogNav } from './components/CatalogNav'
import { TabSpine } from './components/TabSpine'
import { TransitionProvider } from './transitions/TransitionProvider'
import { wakeDemos } from './wakeDemos'
import { loadCatalogFonts } from './fonts'
import './catalog.css'

const SITE_TITLE = 'John Yates - Full-Stack Engineer'
const SITE_URL = 'https://www.johndyates.com'

const fallback = {
  theme: 'hub',
  title: `Work catalog | ${SITE_TITLE}`,
  description: `Work catalog: ${publicWorks.length} pieces of work, each with its own design.`,
}

function metaFor(pathname: string) {
  if (pathname.startsWith('/work/')) {
    const work = findWork(pathname.split('/')[2])
    if (work) {
      return {
        theme: work.theme,
        title: `${work.name} | Work catalog`,
        description: work.tagline,
      }
    }
  }
  return fallback
}

function setMetaName(name: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (el) el.setAttribute('content', content)
}

function setMetaProperty(property: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
  if (el) el.setAttribute('content', content)
}

/* Everything the Catalog changes outside its own wrapper is captured here and
   put back when the route unmounts, so the Portfolio gets its own document. */
function useCatalogDocument(title: string, description: string, pathname: string) {
  const saved = useRef<{ title: string; theme: string | undefined } | null>(null)
  const original = useRef<Record<string, string | null>>({})

  useEffect(() => {
    saved.current = {
      title: document.title,
      theme: document.documentElement.dataset.theme,
    }
    const names = ['description', 'theme-color', 'twitter:title', 'twitter:description']
    const properties = ['og:title', 'og:description', 'og:url']
    for (const name of names) {
      original.current[`name:${name}`] =
        document.querySelector(`meta[name="${name}"]`)?.getAttribute('content') ?? null
    }
    for (const property of properties) {
      original.current[`property:${property}`] =
        document.querySelector(`meta[property="${property}"]`)?.getAttribute('content') ?? null
    }
    original.current.canonical =
      document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null

    loadCatalogFonts()
    wakeDemos()
    document.body.classList.add('catalog-active')

    return () => {
      document.body.classList.remove('catalog-active')
      document.title = saved.current?.title ?? SITE_TITLE
      if (saved.current?.theme === undefined) delete document.documentElement.dataset.theme
      else document.documentElement.dataset.theme = saved.current.theme
      for (const name of names) {
        const value = original.current[`name:${name}`]
        if (value !== null) setMetaName(name, value)
      }
      for (const property of properties) {
        const value = original.current[`property:${property}`]
        if (value !== null) setMetaProperty(property, value)
      }
      const canonical = document.querySelector('link[rel="canonical"]')
      if (canonical && original.current.canonical) canonical.setAttribute('href', original.current.canonical)
    }
  }, [])

  useEffect(() => {
    document.title = title
    setMetaName('description', description)
    setMetaName('theme-color', '#0b0e13')
    setMetaProperty('og:title', title)
    setMetaProperty('og:description', description)
    setMetaProperty('og:url', `${SITE_URL}${pathname}`)
    setMetaName('twitter:title', title)
    setMetaName('twitter:description', description)
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', `${SITE_URL}${pathname}`)
  }, [title, description, pathname])
}

export default function CatalogShell() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const meta = useMemo(() => metaFor(pathname), [pathname])
  // Canonical URLs never carry the index's trailing slash.
  const canonicalPath = pathname === '/work/' ? '/work' : pathname
  const previousPath = useRef(pathname)
  // The index wears the home page's patch-bay bar and grid; each Work page
  // keeps its own theme and the spine.
  const isIndex = pathname === '/work' || pathname === '/work/'

  const rootRef = useRef<HTMLDivElement>(null)
  const focusObserver = useRef<MutationObserver | null>(null)
  const focusTimer = useRef<number | null>(null)

  // Lazy route chunks mount their h1 after the shell does, so wait for it
  // instead of querying once, with a cap so a broken page cannot hold focus.
  const focusHeading = useCallback(() => {
    focusObserver.current?.disconnect()
    focusObserver.current = null
    if (focusTimer.current !== null) window.clearTimeout(focusTimer.current)
    focusTimer.current = null

    const root = rootRef.current
    if (!root) return

    const apply = () => {
      const h1 = root.querySelector<HTMLElement>('h1[tabindex="-1"]')
      if (!h1) return false
      h1.focus({ preventScroll: true })
      return true
    }

    if (apply()) return

    const observer = new MutationObserver(() => {
      if (!apply()) return
      observer.disconnect()
      focusObserver.current = null
      if (focusTimer.current !== null) window.clearTimeout(focusTimer.current)
      focusTimer.current = null
    })
    observer.observe(root, { childList: true, subtree: true })
    focusObserver.current = observer
    focusTimer.current = window.setTimeout(() => {
      observer.disconnect()
      focusObserver.current = null
      focusTimer.current = null
    }, 2000)
  }, [])

  useEffect(
    () => () => {
      focusObserver.current?.disconnect()
      if (focusTimer.current !== null) window.clearTimeout(focusTimer.current)
    },
    [],
  )

  useCatalogDocument(meta.title, meta.description, canonicalPath)

  // Enter at the top, then on each route change move to the new heading.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    focusHeading()
  }, [focusHeading])

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    if (navigationType !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    focusHeading()
  }, [pathname, navigationType, focusHeading])

  return (
    <div className="catalog" data-theme={meta.theme} ref={rootRef}>
      <TransitionProvider>
        {isIndex ? (
          <div className="catalog-index">
            <CatalogNav />
            <Outlet />
          </div>
        ) : (
          <>
            <TabSpine />
            <div className="stage">
              <Outlet />
            </div>
          </>
        )}
      </TransitionProvider>
    </div>
  )
}
