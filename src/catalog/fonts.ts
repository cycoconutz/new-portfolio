/* The Catalog uses its own typefaces, which the Portfolio does not load.
   Fetch them when the Catalog chunk loads, never on the home page. */
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Archivo:wght@400;500;600&family=Audiowide&family=Barlow+Condensed:wght@500;600;700;800&family=DM+Serif+Display&family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Geist:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@300;400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Nunito:wght@300;400;600;700;800&family=Nunito+Sans:wght@400;600;700;800&family=Orbitron:wght@400;500;700&family=Public+Sans:wght@400;500;600&family=Quicksand:wght@400;500;600&family=Share+Tech+Mono&family=Syne&family=Space+Grotesk:wght@400;500;700&family=VT323&family=Work+Sans:wght@300;400;600&display=swap'

let requested = false

export function loadCatalogFonts() {
  if (requested) return
  requested = true
  if (document.querySelector('link[data-catalog-fonts]')) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = FONT_HREF
  link.dataset.catalogFonts = ''
  document.head.append(link)
}
