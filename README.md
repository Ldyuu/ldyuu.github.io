# Studio Alex · 星海档案

以 Alex Chen 为示例身份的个人作品集，视觉借鉴太空歌剧和 Art Deco 终端。运行使用 Next.js App Router、TypeScript、Tailwind CSS、Framer Motion 和 Lucide React。

## 本地运行

需要 Node.js 20.9 或更新版本。

```sh
npm ci
npm run dev
npm run typecheck
npm run build
```

开发地址为 http://localhost:3000。生产构建静态导出至 `out/`，并统一 Windows 上生成的预取分段文件名。GitHub Actions 通过 `SITE_URL` 注入实际 Pages 地址。也可通过 `.env.local` 配置其他静态托管环境的 canonical、OpenGraph、RSS 和 sitemap。

## 目录

```text
app/
  layout.tsx           全局字体、主题、导航与元数据
  page.tsx             开拓者档案、项目、行迹、智库和通讯
  globals.css          色彩变量、切角和公共控件
  styles/              模块、档案页面、项目预览和指令面板样式
  work/[slug]/         四个可直接访问的任务简报
  writing/             年份和标签归档、Markdown 详情及右侧目录
  feed.xml/            RSS 路由
  sitemap.ts           站点地图
  not-found.tsx        跃迁坐标丢失
components/
  chamfer-card.tsx     切角框与准星
  orbit-scene.tsx      Canvas 星轨
  command-palette.tsx  可键盘操作的指令面板
  sound-toggle.tsx     默认静音的 Web Audio 音效
content/               个人资料、履历、技能、案例和 Markdown
lib/                   Markdown 构建、站点元数据和日期
public/                行星图片、可下载示例简历
.github/workflows/     GitHub Pages 部署工作流
```

## 内容与交互

- `content/profile.ts` 保存示例身份、编号、时区、社交链接和邮箱。联系表单在浏览器内生成经过验证的邮件草稿，正式使用时需要配置可收信的邮箱。
- 案例卡片采用原型界面和技术标识。案例中的数字记录研究范围，外部链接指向标注的开源参考。
- 文章索引在 `content/articles.ts` 中配置，正文保存在 `content/articles/`。索引提供中文标题和摘要，英文 Markdown 正文提供语法高亮和自动目录。
- 默认星海暗夜主题。右上角切换空间站浅色或开启音效。`⌘/Ctrl + K` 支持按中文、英文、标签和档案编号检索。
- 首屏原创行星观测图使用内置 ImageGen 生成，压缩为 `public/images/meridian-system.webp`。生成提示词如下。

> Create an original photoreal cinematic planetary observation plate for a premium Art Deco science-fiction personal portfolio. Wide landscape image 3:2. No lettering, no symbols, no UI, no overlays, no watermark. A single enormous ringed exoplanet centered slightly right, portrait of the whole sphere. Its cold silver-blue southern limb is in partial shadow while a crisp, warm champagne sunrise rim catches its upper left edge. Intricate low-contrast slate and ultramarine cloud banding, fine texture from telescope photography. The single thin muted silver ring rises from bottom left to top right at a modest diagonal, with elegant closely spaced thin ring divisions and dark gaps. Center the whole visible globe at about x=60%, y=48%; keep 20% deep near-black indigo breathing room around main subject on every edge. Tiny sparse sharp background stars, nearly black flat deep space at far edges (match #0B0D14). Severe refined lighting, painterly realism, restrained color, deeply immersive; no purple neon, no burst, no fantasy creatures, no existing game objects.
