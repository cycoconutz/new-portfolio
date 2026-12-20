import type { WipeId } from '../transitions/wipes'
import deadwaxShot from '../assets/shots/deadwax.webp'
import twilightShot from '../assets/shots/twilightvotes.webp'
import fluxShot from '../assets/shots/flux.webp'
import ledgerShot from '../assets/shots/ledger.webp'
import warpbayShot from '../assets/shots/warpbay.webp'
import lullaShot from '../assets/shots/lulla.webp'
import ironlogShot from '../assets/shots/ironlog.webp'
import checklistShot from '../assets/shots/checklist.webp'
import livingrulesShot from '../assets/shots/livingrules.webp'

export interface WorkLink {
  label: string
  href: string
  kind: 'live' | 'repo'
}

export interface WorkHome {
  num: string
  tag: string
  desc: string
  proof?: Array<[value: string, label: string]>
  tech: string[]
  skills: string[]
}

export interface Work {
  slug: string
  index: string
  name: string
  tag: string
  year: string
  role: string
  tagline: string
  description: string
  highlights: string[]
  proof?: Array<{ value: string; label: string }>
  tech: string[]
  links: WorkLink[]
  shot: string
  shotSize: [width: number, height: number]
  theme: string
  wipe: WipeId
  /** Drives the home page Featured work strip. */
  featured: boolean
  /** Home-strip fields, kept here so the strip has one source. */
  home?: WorkHome
}

/** Every entry here is published; retired Work lives in archive/works-archive.ts. */
export const publicWorks: Work[] = [
  {
    slug: 'deadwax',
    index: '01',
    featured: true,
    name: 'Deadwax',
    tag: 'Featured',
    year: '2026',
    role: 'Full-stack: design, client, API, database, payments',
    tagline: 'A risograph-printed vinyl marketplace with a checkout that cannot oversell.',
    description:
      "Deadwax is a full-stack marketplace for second-hand records. Buyers browse a full-text catalog, filter by genre, condition and price, add sleeves to a crate, and pay through Stripe's Payment Element. Sellers get fulfillment dashboards with per-item status and inline price and stock editing, buyers review delivered records, and the admin back office shows the payment plumbing: webhook events, the delivery queue and its dead letters. The checkout is built around the failure it used to have: two buyers racing for the last copy could both buy it.",
    highlights: [
      'Checkout claims stock with a conditional update inside one transaction: twenty buyers racing for the last copy produce one order and nineteen 409s',
      'Stripe test payments through Payment Element, with order metadata and an idempotency key on every PaymentIntent, and no card data reaching the server',
      'Signed webhooks recorded in the same transaction as the state change, so a replayed event answers duplicate:true and changes nothing',
      'Transactional outbox for receipts and seller notices, with exponential backoff, dead letters and delivery that cannot duplicate',
      'Postgres full-text search with filters, five sort modes and pagination',
      'OpenTelemetry spans across checkout, webhook and worker, with the trace id on the response and in the logs',
    ],
    proof: [
      { value: '1 of 20', label: 'checkouts win the last copy' },
      { value: '1 of 5', label: 'webhook deliveries, one transition' },
      { value: '0', label: 'duplicate charges or rows' },
      { value: 'p95 5 ms', label: 'at 50 rps, 1,500 requests, local load test' },
      { value: '0.13 s', label: 'warm request; cold start 32.75 s' },
      { value: '29', label: 'tests, CI on every push' },
    ],
    tech: ['TypeScript', 'React', 'Fastify', 'PostgreSQL', 'Drizzle ORM', 'Stripe', 'OpenTelemetry', 'Vitest'],
    links: [
      { label: 'Visit live demo', href: 'https://deadwax-exee.onrender.com/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/deadwax', kind: 'repo' },
    ],
    shot: deadwaxShot,
    shotSize: [1280, 800],
    theme: 'deadwax',
    wipe: 'riso',
    home: {
      num: '02',
      tag: 'featured',
      desc: 'A full-stack vinyl marketplace with a checkout that cannot oversell: race-safe stock claims, Stripe payments with idempotency keys, replay-safe signed webhooks, and a transactional outbox. Plus full-text catalog search, seller fulfillment dashboards, and an admin back office.',
      tech: ['TypeScript', 'React', 'Fastify', 'PostgreSQL', 'Drizzle ORM', 'Stripe', 'OpenTelemetry', 'Vitest'],
      skills: ['typescript', 'react', 'react-router', 'tanstack-query', 'vite', 'nodejs', 'fastify', 'zod', 'postgresql', 'sql', 'drizzle-orm', 'stripe', 'opentelemetry', 'vitest', 'html-css'],
    },
  },
  {
    slug: 'lulla',
    index: '02',
    featured: true,
    name: 'Lulla',
    tag: 'Featured',
    year: '2026',
    role: 'Full-stack: local-first PWA and family sync API',
    tagline: 'A warm, gentle tracker for the first years of family life.',
    description:
      'Lulla is a family tracker for parents of babies and toddlers. It logs feeding, sleep, diapers, routines and milestones with photos, then rolls the days into trends and a calendar. Data lives on the device and works offline; an optional account syncs a family across devices through a Hono API on Neon Postgres.',
    highlights: [
      'Local-first Dexie/IndexedDB store that works offline, with optional account-based family sync',
      'Sync API with last-write-wins conflict handling, revision cursors and cleanup of old delete records',
      'Single-use invite codes, plus server-sent events that notify other family devices of changes',
      'Seven-day stacked trends (sleep, feeding, awake) and a month calendar shaded by hours slept',
      'Web Push reminders, routines and milestones with photos',
      'Installable PWA with CSV export and backup/restore',
    ],
    tech: ['TypeScript', 'React', 'Vite', 'Dexie', 'IndexedDB', 'Hono', 'Neon'],
    links: [
      { label: 'Visit live app', href: 'https://lulla.dev/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/lulla', kind: 'repo' },
    ],
    shot: lullaShot,
    shotSize: [1280, 800],
    theme: 'lulla',
    wipe: 'lull',
    home: {
      num: '01',
      tag: 'featured',
      desc: 'A calm, local-first family tracker: one-tap feeding, sleep, diaper and routine logs with a live timer, milestones, and optional account-based family sync across devices. Free, no ads.',
      tech: ['TypeScript', 'React', 'Vite', 'PWA', 'Neon'],
      skills: ['typescript', 'react', 'react-router', 'vite', 'tailwind', 'zustand', 'recharts', 'pwa', 'indexeddb', 'postgresql', 'sql', 'vitest', 'rtl', 'html-css'],
    },
  },
  {
    slug: 'ironlog',
    index: '03',
    featured: true,
    name: 'IronLog',
    tag: 'Work',
    year: '2026',
    role: 'Full-stack: Spring Boot API, React SPA, single Docker image',
    tagline: 'A strength-training log that turns sessions into volume, streaks and records.',
    description:
      'IronLog is a workout tracker for lifters. Log a session exercise by exercise — sets, reps, weight, RPE — and it rolls everything up into weekly volume, muscle-group splits, streaks and per-lift personal records. A seeded catalog of 65 movements, a searchable picker, editable history and a records board close the loop. One Spring Boot API and a React SPA ship as a single Docker image backed by managed Postgres.',
    highlights: [
      'Spring Boot REST API with Spring Security JWT auth and JPA over PostgreSQL',
      'Volume, muscle-split and streak analytics computed server-side and charted client-side',
      'Personal-record board with estimated 1RM and per-lift progress history',
      '65 seeded exercises, a debounced search picker for building sessions and a muscle-filtered library',
      'Single-image deploy: a multi-stage Docker build packages the React SPA into the Spring jar, which serves it',
      'Dockerized and shipped to Render against a managed Neon Postgres database',
    ],
    tech: ['Java 21', 'Spring Boot', 'Spring Security', 'JPA', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Docker'],
    links: [
      { label: 'Visit live app', href: 'https://ironlog-llgm.onrender.com/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/ironlog', kind: 'repo' },
    ],
    shot: ironlogShot,
    shotSize: [1280, 800],
    theme: 'ironlog',
    wipe: 'iron',
    home: {
      num: '03',
      tag: 'project',
      desc: 'A full-stack strength-training log: record sessions set by set, then see weekly volume, muscle-group splits, streaks, and estimated-1RM personal records. A Spring Boot API and a React SPA ship as a single Docker image over PostgreSQL.',
      tech: ['Java 21', 'Spring Boot', 'Spring Security', 'JPA', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Docker'],
      skills: ['java-spring-boot', 'spring-security', 'jpa', 'postgresql', 'sql', 'react', 'react-router', 'recharts', 'typescript', 'vite', 'docker', 'html-css'],
    },
  },
  {
    slug: 'living-rules',
    index: '13',
    featured: true,
    name: 'Living Rules',
    tag: 'Featured',
    year: '2026',
    role: 'Full-stack: design, retrieval, citation verification, deploy',
    tagline: 'Cited rules Q&A where every sentence carries a verified source note.',
    description:
      'Living Rules answers board and card game rules questions only from passages it retrieved from official publisher rulebooks. Ten games and thirteen pinned editions are searchable through Postgres full-text search, with a strict pass followed by an IDF-weighted fallback rerank. Every answer sentence cites a numbered source note in the margin register, quotes are checked against the stored passage, and the edition, effective date, publisher attribution and official link sit beside the claim. When the passages do not cover a question, it says so. Model-drafted answers are optional, and provider failures or failed quote verification fall back to extractive citations.',
    highlights: [
      'Postgres full-text retrieval: strict websearch pass, then an OR fallback reranked by game-level IDF lexeme coverage over 150 candidates, with numeric lexemes zero-weighted, ordinal expansion and a one-chunk-per-source diversity cap',
      'Verified citations: every sentence maps to integer source notes, rule-number and decimal citations are rejected, and quotes are checked against stored passage text',
      'Fail-closed model path: cached verified answers, a persistent UTC daily request budget, per-IP rate limiting, and automatic extractive fallback on provider or verification failure',
      'Rights-aware corpus: pinned sha256 sources, excerpt-only output with publisher attribution and official links, raw PDFs excluded from git and the Docker image, and a per-source takedown switch',
      'Correction workflow: readers flag answers or submit corrections with evidence, reviewers accept or reject behind an admin token, and accepted rulings publish as community notes',
      'Ships as one Docker image on Render with Neon Postgres (pooled app traffic, direct migrations) and optional Cloudflare Workers AI answers',
    ],
    proof: [
      { value: '98.9%', label: 'recall@5 on the 100-question eval' },
      { value: '92.2%', label: 'citation accuracy; 100% quotes verified' },
      { value: '2,927', label: 'rule chunks indexed across 10 games' },
      { value: '171', label: 'server tests, CI on every push' },
    ],
    tech: ['TypeScript', 'React', 'Vite', 'Fastify', 'PostgreSQL', 'Neon', 'Drizzle ORM', 'pgvector', 'Cloudflare Workers AI', 'Docker', 'Vitest'],
    links: [
      { label: 'Visit live demo', href: 'https://living-rules.onrender.com/', kind: 'live' },
    ],
    shot: livingrulesShot,
    shotSize: [1280, 800],
    theme: 'livingrules',
    wipe: 'scanline',
    home: {
      num: '04',
      tag: 'featured',
      desc: 'A cited rules desk for ten board and card games: answers come only from retrieved rulebook passages, with verified quotes and publisher links in the margin. Postgres full-text retrieval, an eval-backed citation pipeline, and optional model answers that fail closed to extractive.',
      tech: ['TypeScript', 'React', 'Fastify', 'PostgreSQL', 'Neon', 'Drizzle ORM', 'Docker'],
      skills: ['typescript', 'react', 'vite', 'fastify', 'zod', 'postgresql', 'sql', 'drizzle-orm', 'docker', 'vitest', 'html-css'],
    },
  },
  {
    slug: 'warp-bay',
    index: '04',
    featured: false,
    name: 'Warp Bay Auto Lab',
    tag: 'Work',
    year: '2026',
    role: 'Full-stack: .NET API, scheduling domain, realtime board',
    tagline: 'Neon-grade shop scheduling for a fictional flagship bay.',
    description:
      'Warp Bay Auto Lab is an auto-shop scheduler with a synthwave pulse. Drivers pick a service and a warp slot from a live availability grid; advisors confirm, check in and close work orders as each job moves through the shop. Every appointment carries a role-gated status trail, and double-booking a bay or a tech is refused by the booking check. The whole shop — bays, techs, customers and two weeks of appointments — is seeded fictional data, with one-click demo logins so anyone can explore it without signing up.',
    highlights: [
      'ASP.NET Core 8 Minimal API with EF Core and JWT bearer auth',
      'Bookings run the overlap check for the bay and the tech inside one transaction and return 409 on a clash, with row-version concurrency tokens and idempotency keys',
      'Role-gated status state machine (Requested to PickedUp) with a full audit trail of who moved what, and when',
      'SignalR hub that pushes schedule changes to every open board, plus a hosted-service worker for reminder dispatch',
      'Availability grid cached per service and day, with timezone-correct shop hours',
      'Seeded demo world and one-click logins for all four roles, resettable from the UI',
    ],
    tech: ['C#', '.NET 8', 'EF Core', 'SQLite', 'SignalR', 'React'],
    links: [
      { label: 'Visit live demo', href: 'https://cycoconutz.github.io/warp-bay/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/warp-bay', kind: 'repo' },
    ],
    shot: warpbayShot,
    shotSize: [1366, 900],
    theme: 'warpbay',
    wipe: 'warp',
  },
  {
    slug: 'checklist',
    index: '05',
    featured: false,
    name: 'LinkedList',
    tag: 'Work',
    year: '2026',
    role: 'Full-stack: client, server actions, database, Web Push',
    tagline: 'Shared checklists with no accounts: send a link, everyone edits.',
    description:
      'LinkedList is a shared-checklist PWA with no accounts and no passwords, built around its invite links: the link is the access model. Make a list, send the link, and everyone can add, change and complete tasks together with drag-and-drop ordering, priorities, assignees and due dates. Every mutation lands in an audit trail that survives task deletion, members can mute notifications per event, and the whole thing installs as a PWA with Web Push. A Next.js 16 App Router app over Drizzle and Neon serverless Postgres.',
    highlights: [
      'Invite links are the access model: idempotent to re-follow, and rotating the token instantly revokes every outstanding link',
      'Session cookie stores only the sha256 hash of the token, httpOnly; the raw secret never touches the database',
      'Drag-and-drop reorder validated server-side: every task id is checked against the list and the dragged subset is replayed into existing position slots, with optimistic client updates and rollback',
      'Web Push that excludes the actor, honors per-list per-event mute toggles, prunes dead endpoints, sends task titles only, and is fire-and-forget so a push can never fail a write',
      'SWR polling plus focus revalidation, with server order always winning over an in-flight drag',
      'Six sort modes plus status, priority and assignee filters, all synced to the URL as shareable views',
    ],
    tech: ['TypeScript', 'Next.js 16', 'React 19', 'Drizzle ORM', 'Neon', 'Web Push', 'Tailwind CSS'],
    links: [
      { label: 'Visit live app', href: 'https://checklist-cyco.vercel.app/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/checklist', kind: 'repo' },
    ],
    shot: checklistShot,
    shotSize: [1280, 800],
    theme: 'checklist',
    wipe: 'stamp',
  },
  {
    slug: 'twilightvotes',
    index: '06',
    featured: false,
    name: 'TwilightVotes',
    tag: 'Work',
    year: '2025',
    role: 'Front-end: session, faction and vote-tally UI',
    tagline: 'A vote tracker for Twilight Imperium agenda phases.',
    description:
      'TwilightVotes helps a Twilight Imperium table through the agenda phase. Create a session, seat each player with a faction, and track how many votes each player allocates across agendas. Sessions are saved in the browser, so a refresh never loses the table. An agenda reference is built in.',
    highlights: [
      'Local-first sessions saved in the browser (localStorage)',
      'Faction picker and a card per player',
      'Vote allocation tracked per player across agendas',
      'Built-in agenda reference with outcome effects',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Framer Motion'],
    links: [
      { label: 'Visit live site', href: 'https://www.twilightvotes.com/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/Twilight-Votes', kind: 'repo' },
    ],
    shot: twilightShot,
    shotSize: [1280, 800],
    theme: 'twilight',
    wipe: 'agenda',
  },
  {
    slug: 'flux',
    index: '07',
    featured: false,
    name: 'FLUX',
    tag: 'Arcade',
    year: '2026',
    role: 'Front-end: physics, audio and shaders',
    tagline: 'Throw, pluck, and splatter — a physics-and-sound arcade.',
    description:
      'FLUX is a kinetic arcade built with Svelte 5, Rapier2D and the Web Audio API. Drag orbs to fling them, watch collisions become notes and paint splats, toggle gravity and black-hole mode, cycle four foil palettes, and save your splatters as PNGs. Every interaction is immediate — there is no backend, no login, and no build-time API, just canvas, WASM physics and shaders.',
    highlights: [
      'Svelte 5 runes + SvelteKit static: the only Svelte project, for stack diversity',
      'Rapier2D-compat WASM physics: dynamic bodies, restitution 0.88, pinball platforms, pointer-driven impulses',
      'Web Audio collider: collision distance check debounced 120 ms, triangle oscillator through lowpass, quantized to pentatonic/major/minor/chromatic',
      'Canvas paint trails: collision splats with highlight dots, translucent fade, toDataURL snapshots persisted in localStorage',
      'Fake fluid shader: three drifting radial gradients with globalCompositeOperation lighter + grain for a breathing foil field',
      'Six+ input modes: drag/fling, click-to-spawn, shake (Space), gravity invert (G), black hole (B), palette (1-4), paint/sound toggles, Konami code, tilt on mobile',
    ],
    tech: ['Svelte 5', 'SvelteKit', 'Rapier', 'Web Audio API', 'Canvas', 'Vite'],
    links: [
      { label: 'Visit live site', href: 'https://cycoconutz.github.io/flux/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/flux', kind: 'repo' },
    ],
    shot: fluxShot,
    shotSize: [1280, 720],
    theme: 'flux',
    wipe: 'shatter',
  },
  {
    slug: 'ledger',
    index: '09',
    featured: false,
    name: 'Ledger',
    tag: 'Work',
    year: '2026',
    role: 'Front-end: import parser, data layer and local persistence',
    tagline: 'A zero-backend revenue and receipt tracker.',
    description:
      'Ledger is a local-first tracker for small sellers. Import a CSV sales export (a Depop report drops straight in), review the revenue in a filterable table, and log expenses with a category, a label and a receipt photo. Everything is stored on-device with IndexedDB — there is no backend, no login and no account, so records never leave the browser.',
    highlights: [
      'Column-guessing CSV import that maps a resale export (Date of sale, Description, Total) into dated revenue rows',
      'Filterable revenue table with summary totals and label search',
      'Expense entries with category, label and an attached receipt image, all kept locally',
      'IndexedDB persistence plus one-click JSON backup and restore',
      'Zero backend and zero login — the whole app runs client-side',
    ],
    tech: ['JavaScript', 'HTML/CSS', 'IndexedDB', 'CSV'],
    links: [
      { label: 'Visit live site', href: 'https://cycoconutz.github.io/revenue-tracker/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/revenue-tracker', kind: 'repo' },
    ],
    shot: ledgerShot,
    shotSize: [1440, 1200],
    theme: 'ledger',
    wipe: 'stamp',
  },
]

/** Home page strip: public Featured work, in the strip's own order. */
export const featuredWorks: Work[] = publicWorks
  .filter((work) => work.featured && work.home)
  .sort((a, b) => (a.home?.num ?? '').localeCompare(b.home?.num ?? ''))

export function findWork(slug: string | undefined): Work | undefined {
  return publicWorks.find((work) => work.slug === slug)
}
