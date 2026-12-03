export const categories = ["Engineering", "Design", "Experiments"] as const;
type Category = (typeof categories)[number];

export type ProjectSlug = "fieldnotes" | "trace" | "syntax-studies" | "common-form";

export type Project = {
  slug: ProjectSlug;
  code: string;
  title: string;
  category: Category;
  year: string;
  tech: readonly string[];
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
    slug: "fieldnotes", code: "EXP-01", title: "Fieldnotes", category: "Design", year: "2026",
    tech: ["Starlight", "Design Tokens"],
    summary: "为开源团队设计一套安静、易扫描的文档系统。",
    problem: "当安装步骤、设计决策和 API 细节共享同一层导航时，读者很难快速找到当前任务所需的信息。这个概念以首次使用者、贡献者和 API 使用者为三条阅读路径。",
    approach: "以 Astro Starlight 为技术参考，将入门流程与参考材料分开，并为正文大纲保留独立区域。侧栏、正文与代码示例复用同一套间距与排版规则。",
    outcomes: [{ value: "03", label: "阅读路径" }, { value: "02", label: "导航层级" }, { value: "01", label: "共享字体尺度" }],
    demo: "https://starlight.astro.build/getting-started/",
    repository: "https://github.com/withastro/starlight",
    reference: "Astro Starlight",
  },
  {
    slug: "trace", code: "EXP-02", title: "Trace", category: "Engineering", year: "2026",
    tech: ["TypeScript", "Observable Plot"],
    summary: "把时间序列变成能定位、对比和复核的数据面板。",
    problem: "聚合值会掩盖周期变化和观测缺口。这个概念探索如何同时观察数据整体走向和某个时间窗的原始细节。",
    approach: "架构拆分为数据标准化、共享时间尺度和呈现层。以 Observable Plot 的图形标记和尺度为参考，让高亮区间同时反映在图表和配套明细表中。",
    outcomes: [{ value: "02", label: "联动视图" }, { value: "03", label: "时间粒度" }, { value: "01", label: "共享区间状态" }],
    demo: "https://observablehq.com/plot/features/marks",
    repository: "https://github.com/observablehq/plot",
    reference: "Observable Plot",
  },
  {
    slug: "syntax-studies", code: "EXP-03", title: "Syntax Studies", category: "Experiments", year: "2025",
    tech: ["Shiki", "CSS"],
    summary: "研究深浅两种主题下，代码的字形、对比和层次。",
    problem: "代码配色需要同时表达语法和阅读重心。高饱和色彩会让注释、标点和关键字争夺注意力，长时间阅读也更吃力。",
    approach: "以中性底色搭配少量语法颜色，用 Shiki 的语法规则作参考。在两种主题中复核同一组片段，检查注释、嵌套表达式和标点的可读性。",
    outcomes: [{ value: "02", label: "主题配色" }, { value: "05", label: "语法角色" }, { value: "03", label: "示例语言" }],
    demo: "https://shiki.style/",
    repository: "https://github.com/shikijs/shiki",
    reference: "Shiki",
  },
  {
    slug: "common-form", code: "EXP-04", title: "Common Form", category: "Design", year: "2025",
    tech: ["Radix UI", "Accessibility"],
    summary: "用统一的字段和反馈规则简化产品设置。",
    problem: "设置页会不断累积关于标签、间距和错误提示的临时决定。用户需要快速辨认相关字段，维护团队也需要可复用的规则。",
    approach: "定义可见标签、字段说明和验证反馈的位置。基于 Radix Themes 的组件参考，将同一规则扩展到整个设置分组。",
    outcomes: [{ value: "04", label: "字段模式" }, { value: "03", label: "反馈状态" }, { value: "02", label: "密度等级" }],
    demo: "https://www.radix-ui.com/themes/docs/components/text-field",
    repository: "https://github.com/radix-ui/themes",
    reference: "Radix Themes",
  },
];
