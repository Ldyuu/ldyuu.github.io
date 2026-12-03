import type { ProjectSlug } from "./projects";

export const profile = {
  name: "Alex Chen",
  brand: "Studio Alex",
  terminal: "MERIDIAN TERMINAL",
  pathName: "智识",
  identifier: "DEV-2026-01",
  role: "全栈工程师 · 交互设计师",
  description: "我设计清晰好用的界面，也编写支撑它们的代码。近期关注设计系统、前端架构与数据可视化。",
  email: "hello@studioalex.example",
  location: "上海",
  timeZone: "Asia/Shanghai",
  availability: "接受合作咨询",
  social: [
    { label: "GitHub", href: "https://github.com/Ldyuu" },
    { label: "开源参考 · Observable", href: "https://observablehq.com/" },
  ],
} as const;

export const sections = [
  { label: "开拓记录", id: "work" },
  { label: "行迹历程", id: "about" },
  { label: "智库档案", id: "writing" },
  { label: "星际通讯", id: "contact" },
] as const;

type Skill = {
  title: string;
  category: string;
  level: string;
  tools: string;
  practice: string;
  project: ProjectSlug;
};

export const skills: readonly Skill[] = [
  {
    title: "前端工程", category: "ENGINEERING", level: "熟练",
    tools: "TypeScript · React · Next.js · CSS",
    practice: "负责从交互原型到静态发布的完整实现，关注状态模型、键盘操作和生产构建。",
    project: "trace",
  },
  {
    title: "视觉系统", category: "DESIGN SYSTEMS", level: "熟练",
    tools: "Figma · Design Tokens · Typography",
    practice: "把排版、间距和配色落实为可复用的设计变量，并在真实组件中验证可读性。",
    project: "fieldnotes",
  },
  {
    title: "可访问性交互", category: "ACCESSIBILITY", level: "持续实践",
    tools: "ARIA · Keyboard Testing · Prototyping",
    practice: "通过键盘遍历、焦点管理及状态反馈设计，验证表单和弹层能否在不同操作方式下工作。",
    project: "common-form",
  },
  {
    title: "内容工具", category: "CONTENT TOOLING", level: "持续实践",
    tools: "Markdown · Unified · Highlight.js",
    practice: "为长文提供目录、语法高亮和易维护的内容结构，重视阅读节奏。",
    project: "syntax-studies",
  },
];

export const timeline = [
  { period: "2025 — 至今", title: "独立设计工程师", detail: "Studio Alex · 产品原型与前端实现" },
  { period: "2022 — 2025", title: "前端产品工程师", detail: "Common Form · 设计系统与交互工程" },
  { period: "2018 — 2022", title: "计算机科学学士", detail: "人机交互方向 · Web 应用开发" },
] as const;
