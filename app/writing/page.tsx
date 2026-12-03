import { ArticleArchive } from "@/components/article-list";
import { articleIndex } from "@/lib/markdown";
import { pageMetadata } from "@/lib/site";

const description = "Notes on interface design, the web, and engineering practice.";
export const metadata = pageMetadata("Writing", description, "/writing/");

export default async function WritingPage() {
  return (
    <div className="shell inner-page">
      <p className="eyebrow"><span className="index-mark" aria-hidden="true" />Journal</p>
      <h1 className="page-title">Writing</h1>
      <p className="page-lede">{description}</p>
      <ArticleArchive entries={await articleIndex()} />
    </div>
  );
}
