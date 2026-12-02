/* Emit real static HTML for the Catalog after `vite build`.
 *
 * GitHub Pages answers an unknown path with public/404.html and HTTP 404, so a
 * cold hit on /work or /work/<slug> looked missing (and noindex) to crawlers
 * even though the client router could render it. These copies of dist/index.html
 * carry the correct title, description and canonical, so they return HTTP 200
 * and hydrate into the same app. 404.html stays as the fallback for every path
 * that is not a public Work.
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const SITE_URL = 'https://www.johndyates.com'
const SITE_TITLE = 'John Yates - Full-Stack Engineer'

const source = await readFile(join(root, 'src/catalog/data/projects.ts'), 'utf8')
const base = await readFile(join(dist, 'index.html'), 'utf8')

/* The data file is plain literals: one top-level entry per `  {` with `slug:`
   on the next line, then single-line `name` and `tagline` strings. Parsing it
   here keeps the build script out of the image imports. */
function field(block, key) {
  const match = block.match(new RegExp(`^ {4}${key}: '((?:\\\\.|[^'\\\\])*)',?$`, 'm'))
  return match ? match[1].replace(/\\(['"\\])/g, '$1') : null
}

const starts = [...source.matchAll(/^ {2}\{\n {4}slug: '([^']+)',$/gm)]
if (!starts.length) throw new Error('build-work-pages: no Work entries found in projects.ts')

const works = starts.map((start, i) => {
  const block = source.slice(start.index, i + 1 < starts.length ? starts[i + 1].index : source.length)
  const name = field(block, 'name')
  const tagline = field(block, 'tagline')
  if (!name || !tagline) {
    throw new Error(`build-work-pages: missing name or tagline for ${start[1]}`)
  }
  return { slug: start[1], name, tagline }
})

const escapeText = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeAttr = (value) => escapeText(value).replace(/"/g, '&quot;')

function setTitle(html, value) {
  if (!/<title>[\s\S]*?<\/title>/i.test(html)) throw new Error('build-work-pages: no <title>')
  return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeText(value)}</title>`)
}

function setMeta(html, attribute, key, value) {
  const re = new RegExp(`(<meta\\b[^>]*\\b${attribute}="${key}"[^>]*\\bcontent=")[^"]*(")`, 'i')
  if (!re.test(html)) throw new Error(`build-work-pages: no meta ${attribute}=${key}`)
  return html.replace(re, (_, open, close) => `${open}${escapeAttr(value)}${close}`)
}

function setCanonical(html, value) {
  const re = /(<link\b[^>]*\brel="canonical"[^>]*\bhref=")[^"]*(")/i
  if (!re.test(html)) throw new Error('build-work-pages: no canonical link')
  return html.replace(re, (_, open, close) => `${open}${escapeAttr(value)}${close}`)
}

function page({ title, description, path }) {
  const url = `${SITE_URL}${path}`
  let html = setTitle(base, title)
  html = setMeta(html, 'name', 'description', description)
  html = setMeta(html, 'property', 'og:title', title)
  html = setMeta(html, 'property', 'og:description', description)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'name', 'twitter:title', title)
  html = setMeta(html, 'name', 'twitter:description', description)
  html = setCanonical(html, url)
  return html
}

async function write(path, html) {
  const target = join(dist, path)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, html)
}

const indexTitle = `Work catalog | ${SITE_TITLE}`
await write(
  'work/index.html',
  page({
    title: indexTitle,
    description: `Work catalog: ${works.length} pieces of work, each with its own design.`,
    path: '/work',
  }),
)

for (const work of works) {
  await write(
    `work/${work.slug}/index.html`,
    page({
      title: `${work.name} | Work catalog`,
      description: work.tagline,
      path: `/work/${work.slug}`,
    }),
  )
}

console.log(`build-work-pages: wrote ${works.length + 1} static pages (dist/work, dist/work/<slug>)`)
