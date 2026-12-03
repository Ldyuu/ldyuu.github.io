import { ArticleArchive } from "@/components/article-list";
import { articleIndex } from "@/lib/markdown";
import { pageMetadata } from "@/lib/site";

const description = "设计系统、前端工程与数据可视化的实践笔记。";
export const metadata = pageMetadata("智库档案", description, "/writing/");

export default async function WritingPage() {
  return (
    <div className="shell inner-page">
      <p className="eyebrow"><span className="index-mark" aria-hidden="true" />DATA BANK</p>
      <h1 className="page-title">智库档案</h1>
      <p className="page-lede">{description}</p>
      <ArticleArchive entries={await articleIndex()} />
    </div>
  );
}
