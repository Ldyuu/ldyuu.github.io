export const profile = {
  name: "Alex Chen",
  brand: "Studio Alex",
  role: "Independent design engineer",
  headline: "Design with intent.",
  emphasis: "Built to endure.",
  description: "I’m Alex Chen, a design engineer working at the intersection of visual systems, frontend architecture, and the open web.",
  email: "hello@studioalex.example",
  location: "Shanghai, CN",
  timeZone: "Asia/Shanghai",
  availability: "Available for select projects",
  social: [
    { label: "GitHub · Observable", href: "https://github.com/observablehq" },
    { label: "LinkedIn · Observable", href: "https://www.linkedin.com/company/observablehq/" },
  ],
} as const;

export const sections = [
  { label: "Work", id: "work" },
  { label: "Writing", id: "writing" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
] as const;

export const toolbox = [
  { label: "Engineering", tools: "TypeScript, React, Next.js, CSS" },
  { label: "Design", tools: "Figma, typography, design tokens" },
  { label: "Practice", tools: "Accessibility, prototyping, technical writing" },
] as const;

export const timeline = [
  { period: "2025 — Present", title: "Independent design engineer", detail: "Studio Alex · Independent practice" },
  { period: "2022 — 2025", title: "Frontend product engineer", detail: "Common Form · Design systems and product engineering" },
  { period: "2018 — 2022", title: "BSc, Computer Science", detail: "Sample education · Human–computer interaction" },
] as const;
