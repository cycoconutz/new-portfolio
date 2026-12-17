import { featuredWorks } from './catalog/data/projects';

// Featured work comes from the Catalog, the single source of truth. The strip
// keeps its own presentation fields (num, tag, desc, proof, tech, skills) on
// each Catalog entry, so there is no second list to drift.
const linkFor = (work, kind) => work.links.find((link) => link.kind === kind)?.href;

export const projects = featuredWorks.map((work) => ({
  id: work.slug,
  num: work.home.num,
  title: work.name,
  tag: work.home.tag,
  desc: work.home.desc,
  proof: work.home.proof,
  tech: work.home.tech,
  skills: work.home.skills,
  live: linkFor(work, 'live'),
  repo: linkFor(work, 'repo'),
}));

// Visible tech chip text to skill id, so a chip can toggle its skill.
export const techSkill = {
  TypeScript: "typescript",
  React: "react",
  Vite: "vite",
  PWA: "pwa",
  Neon: "postgresql",
  Fastify: "fastify",
  PostgreSQL: "postgresql",
  "Drizzle ORM": "drizzle-orm",
  Stripe: "stripe",
  OpenTelemetry: "opentelemetry",
  Vitest: "vitest",
  "Java 21": "java-spring-boot",
  "Spring Boot": "java-spring-boot",
  "Spring Security": "spring-security",
  JPA: "jpa",
  Docker: "docker",
};

export const skillGroups = [
  {
    cat: "LANGUAGES",
    items: [
      { id: "typescript", name: "TypeScript" },
      { id: "javascript", name: "JavaScript" },
      { id: "sql", name: "SQL" },
      { id: "html-css", name: "HTML / CSS" },
    ],
  },
  {
    cat: "FRONTEND",
    items: [
      { id: "react", name: "React" },
      { id: "vite", name: "Vite" },
      { id: "react-router", name: "React Router" },
      { id: "tailwind", name: "Tailwind CSS" },
      { id: "pwa", name: "PWA" },
      { id: "nextjs", name: "Next.js" },
      { id: "svelte", name: "Svelte" },
      { id: "sveltekit", name: "SvelteKit" },
    ],
  },
  {
    cat: "BACKEND",
    items: [
      { id: "nodejs", name: "Node.js", aliases: ["node"] },
      { id: "csharp-dotnet", name: ".NET", aliases: ["C#"] },
      { id: "express", name: "Express" },
      { id: "fastify", name: "Fastify" },
      { id: "graphql", name: "GraphQL" },
      { id: "postgresql", name: "PostgreSQL" },
      { id: "mysql", name: "MySQL" },
      { id: "mongodb", name: "MongoDB" },
    ],
  },
  {
    cat: "QUALITY & OPS",
    items: [
      { id: "vitest", name: "Vitest" },
      { id: "jest", name: "Jest" },
      { id: "rtl", name: "React Testing Library" },
      { id: "playwright", name: "Playwright" },
      { id: "github-actions", name: "GitHub Actions" },
      { id: "docker", name: "Docker" },
      { id: "aws", name: "AWS" },
      { id: "datadog", name: "Datadog" },
    ],
  },
];

export const alsoSkills = [
  { id: "drizzle-orm", name: "Drizzle ORM" },
  { id: "stripe", name: "Stripe" },
  { id: "opentelemetry", name: "OpenTelemetry" },
  { id: "zod", name: "Zod" },
  { id: "redux", name: "Redux" },
  { id: "zustand", name: "Zustand" },
  { id: "tanstack-query", name: "TanStack Query" },
  { id: "recharts", name: "Recharts" },
  { id: "indexeddb", name: "IndexedDB" },
  { id: "figma", name: "Figma" },
  { id: "java-spring-boot", name: "Java / Spring Boot" },
  { id: "spring-security", name: "Spring Security" },
  { id: "jpa", name: "JPA" },
];

export const experience = [
  {
    date: "Sep 2022 - Sep 2026",
    location: "Remote",
    role: "Full-Stack Web Developer",
    company: "KUKUI",
    bullets: [
      "Shipped Node and Express APIs over MySQL and MongoDB on AWS; migrated REST to GraphQL with Apollo.",
      "Shipped 10 POS integrations including Tekmetric, plus React UIs for inventory and scheduling.",
      "Built 200 customer sites a year on an in-house CMS and lifted mobile Lighthouse scores from the 50s to the high 90s.",
      "Owned features end to end for software used by thousands of people daily, from Figma to production.",
      "Reviewed code on a 32-person team, and wrote the onboarding and training docs new hires use.",
      "Wrote Jest tests, monitored production in Datadog, and traced bugs to root cause rather than symptoms.",
    ],
  },
  {
    date: "Jun 2022 - Sep 2022",
    role: "Teaching Assistant",
    company: "2U",
    desc: "Guided students through full-stack development fundamentals: JavaScript, React, Node.js, MySQL, and more. Resolved technical issues, reported deprecated curriculum, and helped students build autonomy in front-end development.",
  },
  {
    date: "2022",
    role: "Software Dev Immersive",
    company: "University of Texas at Austin",
    desc: "450+ hour intensive program covering full-stack development: JavaScript, React, jQuery, MySQL, APIs, Git, Node.js, Express, Jest, Handlebars, MongoDB, GraphQL, and Salesforce.",
  },
];

// The scrolling strip: a few headline skills, then everything in the "also" list.
export const ribbonSkills = [
  ...new Set([
    "TypeScript", "React", "Node.js", "GraphQL", "PostgreSQL", "Fastify", "Stripe", "Docker", "Vitest", "Tailwind CSS",
    ...alsoSkills.map((s) => s.name),
  ]),
];

// ---- Skill lookups ----
export const allSkills = [...skillGroups.flatMap((g) => g.items), ...alsoSkills];

const experienceText = experience
  .map((e) => [e.desc, ...(e.bullets || [])].filter(Boolean).join(" "))
  .join(" ")
  .toLowerCase();

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

// True when the skill's name (or an alias) appears as a whole word in experience copy.
export function usedInExperience(skill) {
  return [skill.name, ...(skill.aliases || [])].some((term) =>
    new RegExp(`(^|[^a-z0-9])${escapeRe(term.toLowerCase())}($|[^a-z0-9])`).test(experienceText)
  );
}
