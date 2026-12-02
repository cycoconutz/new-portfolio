/* Retired and unpublished Work.
   Nothing imports this file, so neither these entries nor their screenshots
   are bundled or emitted. Kept only as a record; do not route to them. */

import type { Work } from '../data/projects'
import vaultShot from '../assets/shots/vault.webp'
import solaceShot from '../assets/shots/solace.webp'
import karmaticShot from '../assets/shots/karmatic.webp'
import tictactoeShot from '../assets/shots/tictactoe.webp'

export const archivedWorks: Work[] = [
  {
    slug: 'karmatic',
    index: '08',
    featured: false,
    name: 'Karmatic',
    tag: 'Work',
    year: '2021',
    role: 'Full-stack, team capstone',
    tagline: 'A MERN-stack single-page app, built by three.',
    description:
      'Karmatic was a three-person bootcamp capstone: a MERN single-page application with authentication and live data. It was the project where the whole stack clicked: routing, sessions, an API and a real database working together.',
    highlights: [
      'MongoDB, Express, React and Node built as one SPA',
      'Session authentication across the client and API',
      'Live data backed by a document database',
      'Shipped by a team of three on a deadline',
    ],
    tech: ['JavaScript', 'React', 'Express', 'MongoDB'],
    links: [
      { label: 'Visit live site', href: 'https://karmatic.onrender.com/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/Karmatic', kind: 'repo' },
    ],
    shot: karmaticShot,
    shotSize: [1280, 800],
    theme: 'karmatic',
    wipe: 'crt',
  },
  {
    slug: 'vault',
    index: '10',
    featured: false,
    name: 'Vault',
    tag: 'Work',
    year: '2025',
    role: 'Front-end: search, filter and detail explorer',
    tagline: 'A brutalist explorer for the Art Institute of Chicago.',
    description:
      "Vault pulls from the Art Institute of Chicago's open-access API to let you search, filter and pin more than 65,000 artworks. Search is debounced and synced to the URL, so any browse you find can be copied, shared and reopened exactly as you left it.",
    highlights: [
      'Debounced search synced to the URL for shareable, restorable queries',
      'Faceted filtering across department, medium and date',
      'Lazy, resilient imagery with progressive loading and graceful failures',
      'Hard-edged brutalist layout with zero rounded corners',
    ],
    tech: ['TypeScript', 'React', 'Vite', 'REST API'],
    links: [
      { label: 'Visit live site', href: 'https://cycoconutz.github.io/vault/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/vault', kind: 'repo' },
    ],
    shot: vaultShot,
    shotSize: [1280, 800],
    theme: 'vault',
    wipe: 'scanline',
  },
  {
    slug: 'tictactoe',
    index: '11',
    featured: false,
    name: 'Tic-Tac-Toe',
    tag: 'Arcade',
    year: '2026',
    role: 'Front-end: game engine, AI opponent, coach',
    tagline: 'Tic-tac-toe against an engine that never slips.',
    description:
      'A tic-tac-toe game against a perfect-play minimax engine that reviews every move you make. The engine plays optimally and tells you whether you found a good one, and if not, which square held. Corners are the sharpest openings because they leave the centre as the only reply that holds a draw.',
    highlights: [
      'Minimax engine with perfect play: never loses, only draws',
      'Move coach that reviews every move and explains which square was better',
      'Score tracking across rounds with win/draw/loss counts',
      'Move log with full game history',
      'Responsive design with a clean, dark UI',
    ],
    tech: ['JavaScript', 'HTML/CSS', 'Minimax'],
    links: [
      { label: 'Visit live site', href: 'https://cycoconutz.github.io/tic-tac-toe/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/tic-tac-toe', kind: 'repo' },
    ],
    shot: tictactoeShot,
    shotSize: [1280, 900],
    theme: 'tictactoe',
    wipe: 'crt',
  },
  {
    slug: 'solace',
    index: '12',
    featured: false,
    name: 'Solace',
    tag: 'Work',
    year: '2025',
    role: 'Front-end: motion, UX and persistence',
    tagline: 'A soft pastel space to breathe and reflect.',
    description:
      'Solace is a small, quiet app for slowing down. Guided breathing sessions animate through pure CSS transitions, and a mood journal stores entries locally so the whole thing works offline with nothing to sign up for.',
    highlights: [
      'Animated breathing patterns driven by CSS transitions, no animation library',
      'Mood journal with localStorage persistence',
      'Glassmorphism surfaces and pastel gradients',
      'Designed around accessibility and reduced-motion fallbacks',
    ],
    tech: ['TypeScript', 'React', 'Vite', 'CSS'],
    links: [
      { label: 'Visit live site', href: 'https://cycoconutz.github.io/solace/', kind: 'live' },
      { label: 'View source', href: 'https://github.com/cycoconutz/solace', kind: 'repo' },
    ],
    shot: solaceShot,
    shotSize: [1280, 800],
    theme: 'solace',
    wipe: 'bloom',
  },
]
