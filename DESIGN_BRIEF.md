# Design Brief: Work catalog and signal-sweep transition

Updated: 2026-12-01

## Subject
A new `/work` page on johndyates.com: the full Catalog of Work (strongest 6 to 8 entries), plus a new transition from the home page into it. Each Work also gets its own page at `/work/:slug`.

## Audience
Reviewers: recruiters and hiring managers.

## One job
Move a Reviewer from the home page to a Work they want to open, without leaving johndyates.com, so they can review Work and then email the owner. The Resume stays one click away.

## Direction
The existing patch-bay look (slate panels, aluminum text, amber LED, red cable) extended to a Catalog index, with a signal-sweep transition that makes the move feel like patching a cable into a new port. Each Work page keeps its own unique theme.

## Palette (existing tokens in `src/styles.css`)
- `#23262b` slate, page background
- `#2b2f35` panel
- `#1a1d21` pane
- `#c9ccd1` aluminum, body text
- `#f0a020` LED amber, focus and active
- `#e0452f` cable red, wires and ports (`#ff8a77` for small text)

Each Work page: its own palette from its theme tokens (carried over from portfolio-tabs `themes.css`).

## Type
- Display and body: Schibsted Grotesk
- Labels and ports: JetBrains Mono
- Scale: reuse the home page's scale. No new faces on the index. Work pages keep their own fonts.

## Layout
`/work` index in the home page's patch-bay language: a header row, then a grid of Work tiles styled as modules with an OUT port label. Each tile shows its screenshot and hints at its Work's palette and type (accent edge and a type sample). Hover or focus lights the port. Opening a tile uses that Work's own wipe into its themed page.

```
[ nav ]
work_catalog                       resume
+-----------+ +-----------+ +-----------+
| OUT 01    | | OUT 02    | | OUT 03    |
| shot      | | shot      | | shot      |
| name tag  | | name tag  | | name tag  |
+-----------+ +-----------+ +-----------+
...
```

## Principles
1. The index looks like the home page. The Work pages do not.
2. One cable, one port: every transition is a signal going somewhere.
3. The path to the Resume and the email never disappears.
4. No skill filtering on this page.

## Memorable element
The signal-sweep: on the home page the strip's OUT ports light up, a red wire sweeps across the viewport and resolves into the `/work` index.

## Transition spec
- Trigger: any link to `/work` from the home page (strip, nav, hero).
- Sequence: port lights (about 150 ms), wire sweeps and fills (about 500 ms), route changes under the cover, index modules plug in with a short stagger (about 350 ms).
- Total under 1.2 s. `prefers-reduced-motion`: no sweep, a short fade only.
- Built with GSAP (already a dependency). The Catalog's existing wipes stay for Work pages. Every wipe finishes within the cover/reveal timings in its provider.

## Content
Work data: the Catalog's `projects.ts`, moved into this repo as the single source of truth, with a `featured` flag driving the home strip. Public set: Lulla, Deadwax, IronLog, Warp Bay Auto Lab, LinkedList, FLUX, Ledger, TwilightVotes (pending a claims audit against each repo). Karmatic, Vault, Tic-Tac-Toe and Solace are not public.

## Constraints
- React 19, Vite 8, GSAP. Add `react-router-dom` with real paths and a `404.html` fallback for GitHub Pages.
- Responsive to 360 px, visible keyboard focus, reduced motion respected, contrast checked.
- Resume: keep `RESUME_VERSION` and the one-page master resume rules from the root AGENTS.md.
- Deploy only after the owner confirms.

## Avoid
- A generic rounded-card grid.
- Fade-and-slide-up on every tile.
- Gradient washes.
- New fonts or colors on the index.

## Constraint card
None drawn. The site already has a strong system, so the index follows it.

## Decisions and assumptions
- 2026-12-01: Catalog moves into this repo (ADR 0001). Skill filtering on the Catalog page is out of scope.
- 2026-12-01: Transition is a new patch-bay signal sweep; existing per-Work wipes stay inside the Catalog.
- 2026-12-01: Index matches the home page; tiles preview each Work's theme. Each Work page keeps its own design.
- 2026-12-01: Public Catalog is 8 entries (proposed set), each audited against its repo.
- Assumption: nav gets a "work" link; the home strip links to `/work`.
