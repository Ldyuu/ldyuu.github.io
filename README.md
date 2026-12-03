# Studio Alex

以 Alex Chen 为示例身份的个人作品集。Next.js App Router 负责路由和静态导出，TypeScript 定义内容模型，Tailwind CSS 处理基础样式和工具类，Framer Motion 用于导航指示器，Lucide 提供界面图标。字体随站点打包。

## 本地运行

需要 Node.js 20.9 或更新版本。

```sh
npm ci
npm run dev
```

开发地址为 http://localhost:3000。用 `npm run typecheck` 检查类型，用 `npm run build` 生成 `out/`。构建结束时统一路由预取文件名，修正 Next.js 在 Windows 上导出的路径分隔符。静态托管应启用目录索引，并为无匹配路径返回导出的 `404.html`。通过 `.env.local` 中的 `SITE_URL` 覆盖 canonical、OpenGraph、RSS 和 sitemap 使用的站点地址。

## 目录

```text
app/
  layout.tsx           根布局、字体、全局元数据
  page.tsx             首页
  globals.css          主题变量、网格、导航和公共控件
  styles/              首页、项目画面、阅读页和命令面板样式
  work/[slug]/         项目案例页
  writing/             归档与 Markdown 文章页
  feed.xml/            RSS 路由
  sitemap.ts           sitemap
  not-found.tsx        404
components/            导航、主题、命令面板、项目、归档和表单
content/
  profile.ts           身份、站内导航、工具箱和经历
  projects.ts          项目案例、成果数据、参考项目链接
  articles.ts          文章索引与标签
  articles/            Markdown 正文
lib/                   Markdown 构建、日期和站点元数据
public/                首屏图片和下载简历
scripts/               PDF 简历源文件及静态导出文件名修正
```

## 示例内容和交互

- 在 `content/profile.ts` 修改身份、时区、邮箱和链接。示例邮箱使用保留域名，社交链接指向案例引用的开源团队。
- 项目画面为概念原型。案例的成果数据描述原型范围，外部 Demo 和 GitHub 链接指向标注的开源参考。新项目需在 `components/project-art.tsx` 注册其画面。
- 新文章在 `content/articles.ts` 注册，并将同名 Markdown 写入 `content/articles/`。目录及阅读时间由正文生成。高亮依赖标准围栏代码块中的语言标识。
- `⌘ K` 或 `Ctrl K` 打开命令面板，支持搜索标题、摘要和标签。面板内可选择跟随系统主题。复制邮箱使用浏览器剪贴板 API，在 HTTPS 或 localhost 上可用。
- 联系表单演示本地校验与提交状态。下载简历是可独立打开的 PDF。编辑简历源文件后，用装有 ReportLab 的 Python 运行 `python scripts/make_resume.py` 重新生成。
- 首屏照片由内置 imagegen 生成并压缩为 WebP。提示词如下。

> Generate a single photorealistic editorial architectural photograph for Studio Alex, a Swiss editorial design engineer portfolio. Landscape 4:3. Close upward view of monumental exposed board-formed concrete stairs, angular intersecting slabs and a square skylight. High contrast black-and-white with silvery warm-neutral grain, daylight from upper right slicing diagonally across the concrete. A large shadowed mass at bottom left and a crisp diagonal stair rising from left to right. Put visual tension around the center and right of the crop, clean geometry, tangible subtle grain. Architectural magazine, analog 35mm, quiet and spare. Realistic construction and surfaces. No people, no text, no borders, no watermarks, no graphics.
