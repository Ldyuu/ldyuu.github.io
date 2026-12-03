export type Article = {
  slug: string;
  code: string;
  title: string;
  titleZh: string;
  date: string;
  tags: readonly string[];
  summary: string;
};

export const articles: readonly Article[] = [
  {
    slug: "designing-for-the-in-between", code: "DATA_014", title: "Designing for the in-between",
    titleZh: "为操作与结果之间的时刻设计", date: "2026-11-18", tags: ["Design", "Interaction"],
    summary: "从点击保存到看到结果，如何让异步状态、焦点与反馈保持连贯。",
  },
  {
    slug: "a-practical-guide-to-design-tokens", code: "DATA_013", title: "A practical guide to design tokens",
    titleZh: "设计变量实用指南", date: "2026-10-06", tags: ["Engineering", "Design"],
    summary: "从视觉角色出发，用一套能跨主题、产品和团队维护的命名表达设计决策。",
  },
  {
    slug: "small-interfaces-for-big-data", code: "DATA_009", title: "Small interfaces for big data",
    titleZh: "用小界面阅读大规模数据", date: "2025-12-12", tags: ["Engineering", "Data"],
    summary: "控制时间窗口，保留观测缺口，把图表中的结论追溯到原始数据。",
  },
];
