import { publicWorks } from '../data/projects'

const done = new Set<string>()
const FONT_VARS = ['--font-display', '--font-body', '--font-mono']
const WEIGHTS = [400, 600, 700]

/* Reads a theme's font stacks from its CSS tokens and asks the browser to
   fetch the first family of each. */
function preloadFonts(theme: string) {
  const probe = document.createElement('div')
  probe.dataset.theme = theme
  probe.hidden = true
  document.body.append(probe)
  const style = getComputedStyle(probe)
  const families = new Set(
    FONT_VARS.map((name) => style.getPropertyValue(name).split(',')[0].trim()).filter(Boolean),
  )
  probe.remove()
  families.forEach((family) => {
    WEIGHTS.forEach((weight) => {
      document.fonts.load(`${weight} 1em ${family}`).catch(() => {})
    })
  })
}

/* Fire and forget: navigation never waits on this. */
export function preloadDestination(to: string, theme: string) {
  if (done.has(to)) return
  done.add(to)
  preloadFonts(theme)
  const shot = publicWorks.find((work) => `/work/${work.slug}` === to)?.shot
  if (shot) new Image().src = shot
}
