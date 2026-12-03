export type Article = {
  slug: string;
  title: string;
  date: string;
  tags: readonly string[];
  summary: string;
};

export const articles: readonly Article[] = [
  {
    slug: "designing-for-the-in-between",
    title: "Designing for the in-between",
    date: "2026-11-18",
    tags: ["Design", "Interaction"],
    summary: "The moments between a decision and its outcome deserve a place in the design system.",
  },
  {
    slug: "a-practical-guide-to-design-tokens",
    title: "A practical guide to design tokens",
    date: "2026-10-06",
    tags: ["Engineering", "Design"],
    summary: "How to give a visual decision a name that survives changes in theme, product, and team.",
  },
  {
    slug: "small-interfaces-for-big-data",
    title: "Small interfaces for big data",
    date: "2025-12-12",
    tags: ["Engineering", "Data"],
    summary: "Choose a readable time window, keep the source close, and preserve the details that change the answer.",
  },
];
