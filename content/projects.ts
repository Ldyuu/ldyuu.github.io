export const categories = ["Engineering", "Design", "Experiments"] as const;
type Category = (typeof categories)[number];

export type ProjectSlug = "fieldnotes" | "trace" | "syntax-studies" | "common-form";

export type Project = {
  slug: ProjectSlug;
  title: string;
  category: Category;
  year: string;
  summary: string;
  problem: string;
  approach: string;
  outcomes: readonly { value: string; label: string }[];
  demo: string;
  repository: string;
  reference: string;
};

export const projects: readonly Project[] = [
  {
    slug: "fieldnotes",
    title: "Fieldnotes",
    category: "Design",
    year: "2026",
    summary: "A quieter documentation system for teams that ship in public.",
    problem: "A common problem in expanding documentation is that setup steps, decisions, and API details end up in the same navigation. Readers arrive with a specific job and need to know where to start.",
    approach: "This concept uses Starlight as its technical reference. The design separates the first-run path from reference material and gives the article outline its own rail. One spacing scale ties the sidebar, article, and code examples together.",
    outcomes: [
      { value: "03", label: "Reader paths mapped" },
      { value: "02", label: "Navigation levels" },
      { value: "01", label: "Shared type scale" },
    ],
    demo: "https://starlight.astro.build/getting-started/",
    repository: "https://github.com/withastro/starlight",
    reference: "Astro Starlight",
  },
  {
    slug: "trace",
    title: "Trace",
    category: "Engineering",
    year: "2026",
    summary: "An instrument panel for making sense of time-series data.",
    problem: "A single aggregate can hide seasonality and gaps. This concept explores how an analyst can compare two periods and still see the shape of the original data.",
    approach: "The specification separates data normalization, shared time scales, and presentation. Observable Plot informed the mark and scale model. A selected interval is visible in both the chart and its companion data table.",
    outcomes: [
      { value: "02", label: "Synchronized views" },
      { value: "03", label: "Time-grain options" },
      { value: "01", label: "Shared interval state" },
    ],
    demo: "https://observablehq.com/plot/features/marks",
    repository: "https://github.com/observablehq/plot",
    reference: "Observable Plot",
  },
  {
    slug: "syntax-studies",
    title: "Syntax Studies",
    category: "Experiments",
    year: "2025",
    summary: "A type study for reading source code in light and dark.",
    problem: "A good code palette needs distinct token roles and readable comments across themes. Saturated accents can make examples harder to read by giving every token the same visual weight.",
    approach: "This study pairs a neutral base with a narrow token palette. Shiki provides the reference grammars. The same source snippets can be reviewed in both themes, focusing on punctuation, comments, and nested expressions.",
    outcomes: [
      { value: "02", label: "Theme palettes" },
      { value: "05", label: "Token roles" },
      { value: "03", label: "Sample languages" },
    ],
    demo: "https://shiki.style/",
    repository: "https://github.com/shikijs/shiki",
    reference: "Shiki",
  },
  {
    slug: "common-form",
    title: "Common Form",
    category: "Design",
    year: "2025",
    summary: "A compact vocabulary for product settings and form states.",
    problem: "Product settings accumulate decisions about labels, spacing, and errors. That makes related tasks feel inconsistent and makes it harder to scan for the field you need.",
    approach: "The concept defines a field anatomy with a visible label, contextual description, and dedicated validation slot. Radix Themes supplies the component reference. A settings group repeats the same logic at the section level.",
    outcomes: [
      { value: "04", label: "Field patterns" },
      { value: "03", label: "Feedback states" },
      { value: "02", label: "Density scales" },
    ],
    demo: "https://www.radix-ui.com/themes/docs/components/text-field",
    repository: "https://github.com/radix-ui/themes",
    reference: "Radix Themes",
  },
];
