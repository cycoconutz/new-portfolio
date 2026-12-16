# Port notes: Catalog into the Portfolio

Task: move the Catalog from `portfolio-tabs` into this repo at `/work` and
`/work/:slug`, with real paths on GitHub Pages, without deploying.

## What landed

- `src/catalog/` holds the Catalog code: `CatalogShell.tsx` (route layout),
  `components/`, `data/projects.ts` (single source of truth), `pages/`,
  `transitions/`, `wakeDemos.ts`, `fonts.ts`, `assets/shots/`, `catalog.css`.
- `src/AppRouter.jsx` adds `BrowserRouter` with `/` (the existing `Portfolio`),
  `/work` (index, lazy), `/work/:slug` (Work page, lazy), and a catch-all to
  `/`. The Catalog shell, index and Work page are separate lazy chunks, so the
  home page never downloads Catalog code or CSS.
- `src/main.jsx` renders `AppRouter` inside `StrictMode`.
- `public/404.html` plus a small script in `index.html` hand deep links back to
  the app at the domain root (`/?redirect=%2Fwork%2Flulla` is rewritten to
  `/work/lulla` before the router starts).
- `public/sitemap.xml` lists the home page, `/work` and the eight public Work.
  `robots.txt` points at it.

## CSS scoping

The Catalog CSS was global and theme-driven (`html[data-theme]`). It is now
`src/catalog/catalog.css`, generated from `portfolio-tabs` `index.css`,
`themes.css` and `tokens.css` with every selector prefixed under `.catalog`:

- `body` styles and tokens move to the `.catalog` wrapper.
- Theme tokens match `.catalog[data-theme='x']` and `.catalog [data-theme='x']`
  so the transition curtain still gets its destination theme.
- The Portfolio's global `nav`, `section` and `footer` rules reach into the
  Catalog, so a small guard block resets only what they add (nav alignment and
  a stray bottom border, section padding and top border, footer top border).
- `body.catalog-active` (added by `CatalogShell`) hides the home grid overlay
  and paints the catalog background. It is removed on unmount.
- The stylesheet is imported by the lazy `CatalogShell`, so it is a separate
  CSS chunk (`CatalogShell-*.css`) that the home page never loads.

`document.documentElement.dataset.theme` is never set. `CatalogShell` captures
the title, description, theme-color, Open Graph and Twitter tags and the
canonical link on mount and restores them on unmount; it also clears any stale
`data-theme` on the document element.

## Data

`src/catalog/data/projects.ts` exports `works` and derives:

- `publicWorks`: the eight public Work (lulla, deadwax, ironlog, warp-bay,
  checklist, flux, ledger, twilightvotes)
- `featuredWorks`: the three with `featured`, ordered by the strip's own `num`
- `findWork`: public lookups for routes and meta

Karmatic, Vault, Tic-Tac-Toe and Solace keep their data with `public: false`.
They are absent from the index, the spine, the pager and the sitemap, and their
URLs redirect to `/work`.

Each Work carries a `home` object with the strip's own fields (`num`, `tag`,
`desc`, `proof`, `tech`, `skills`). `src/data.js` maps `featuredWorks` into the
shape `components/Projects.jsx` already used, so the strip and the skills
ribbon keep working from one list.

## Wording fixes applied

From `docs/claims-audit.md`:

- FLUX: "the only Svelte project" (was "only non-React project").
- Ledger: dropped "running totals" and "category color chips".
- Warp Bay: tech lists SQLite (not SQL Server), "refused by the booking check"
  (not "at the database level"), and no "role policies".
- TwilightVotes is unchanged; the decision is still pending.

## Things that differ from the brief

- Home strip tags still read FEATURED and PROJECT (kept in `home.tag`), so the
  strip is pixel-identical. The Catalog itself says Work in its tags and copy.
- The navigation gained a sixth item, which wrapped to two rows at 390px. A
  `max-width: 430px` rule tightens the nav gap and size so it stays one row.
- No sitemap existed; one was added because the brief asked to filter non-public
  Work out of it.
- `CatalogShell` uses `Outlet` rather than a nested `Routes` tree, so the
  browser URL is the only source of truth for the active route.
- Catalog font links are injected when the chunk loads, not in `index.html`.

## Verified

- `npm run lint`, `npm run typecheck`, `npm run build` all pass.
- Headless Chrome (1280x900 and 390x844): home renders, nav work link and
  "view all work" route to `/work` client-side, `/work` shows 8 tiles, Lulla
  renders with its theme and title/meta, `/work/karmatic` redirects to `/work`,
  body class and document theme are cleared on the way back.
- A static server that returns `404.html` for unknown paths confirmed the full
  refresh flow: `/work/lulla` -> 404 -> `/?redirect=...` -> `/work/lulla`.
- Home screenshots before/after differ only in the added nav item, the strip
  CTA copy, and animated content (signal monitor values, typed headings,
  ribbon position). Layout, type, spacing and colors are unchanged.

## Signal sweep

`src/motion/SignalSweep.jsx` owns the transition from the home page into
`/work`. A provider mounted above the routes (`AppRouter`) renders one fixed,
`aria-hidden` overlay and exposes `useSignalSweep()`. The nav "work" link and
the strip CTA call the same `sweep` handler; `/work` links inside the Catalog
do not, so the Catalog's own per-Work wipes are unchanged.

Sequence (GSAP): visible OUT ports pulse amber for about 150 ms (the nav item
when the strip is offscreen), the red cable stroke-draws across the viewport
toward the far edge, then a pane-colored circle fills from the trigger point
(about 500 ms total). `navigate('/work', { state: { sweep: true } })` fires
under the cover. Once the index mounts, the cover fades and `IndexPage` plugs
the tiles in with a short stagger, only when router state says a sweep brought
the reviewer there. Total about 1.0 s.

The overlay ignores repeated clicks while running, lets modified and non-left
clicks through to the browser, and keeps keyboard activation working because it
intercepts the click after the link has received it and navigates itself.
`prefers-reduced-motion` skips the cable and fill: navigate immediately, then a
150 ms fade. A direct load of `/work` or a move back to `/` has no overlay.

Verified with headless Chrome at 1280x900 and 390x844 (frames at about 0, 250,
600 and 1000 ms in `catalog-port/sweep/`): the pulse, cable, cover and reveal
all show, the URL ends at `/work`, the index heading receives focus, ctrl-click
stays on the home page without a sweep, a keyboard-style click runs the sweep,
a reduced-motion click lands on `/work` with the overlay gone at 120 ms, and a
direct `/work` load shows visible tiles with no overlay.

## Index redesign (patch bay)

The `/work` index now wears the home page's look instead of the navy hub: slate
background with the 44px grid, the home top bar (section links back home, "work"
active, resume link) via `components/CatalogNav.tsx`, a `work_catalog` header with
a computed lede, and a module grid. Index markup is wrapped in `.catalog-index`;
all index CSS is scoped under it, so a Work page (`TabSpine` plus `.stage`) and
the home page are unchanged. Each tile gets its Work's `data-theme`, so its
accent edge, display face and hover glow come from that Work; the LED lights
amber on hover and focus-visible. Display numbers in the index and the spine are
derived from the position in `publicWorks` (01..08; stored indexes untouched).
Resume and email come from `src/site.ts`. The sweep cable is 3.5px wide under
600px.

Verified with headless Chrome at 1280x900 and 360x800: 29/29 checks passed,
including contiguous ports, no horizontal scroll at 360, one mobile column, no
console errors, the home nav sweep reaching `/work`, a tile click running its
own wipe, and Lulla's page keeping its theme and spine.

## Signal monitor live previews

`SignalMonitor` now ends with a chevron button (`.mon-toggle`, aria-expanded)
that opens a slide-down tray inside the hero panel with three live iframes of
the monitor's sites (Deadwax, IronLog, Lulla, links from the Catalog data).
The tray uses a `grid-template-rows` transition; the arrow rotates to point
up and clicking it closes the tray again. Iframes mount only on the first
open, render at 1280x800 and a ResizeObserver scales each iframe to its 16:10
card, in a three-across row (stacked under 600px). After the close
transition the iframes unmount. Reduced motion turns the transitions off.

Deadwax and IronLog previously sent `X-Frame-Options: SAMEORIGIN`, so their
apps now allow framing from `https://www.johndyates.com` (and the apex) with a
CSP `frame-ancestors` rule instead (`deadwax/server/src/app.ts`,
`ironlog/backend/.../SecurityConfig.java`). Both have a test asserting the
header. Lulla had no frame restriction.

## Still to do

- The signal-sweep transition from the home strip into `/work` (separate task).
- Retire `portfolio-tabs` and its Pages URL once this is live, and update the
  catalog-entry agent, resume and old posts that link to it.
- Deploy only after the owner confirms.
