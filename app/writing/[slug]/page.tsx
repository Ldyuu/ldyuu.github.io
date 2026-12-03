import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/content/articles";
import { formatDate } from "@/lib/date";
import { readArticle } from "@/lib/markdown";
import { pageMetadata } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return pageMetadata(article.titleZh, article.summary, `/writing/${slug}/`);
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await readArticle(slug);
  if (!article) notFound();

  return (
    <div className="shell inner-page">
      <Link className="back-link" href="/writing/">返回智库档案</Link>
      <article>
        <header className="detail-header">
          <p className="eyebrow"><span className="index-mark" aria-hidden="true" />{article.code} · {article.tags.join(" · ")}</p>
          <h1 className="page-title article-page-title">{article.titleZh}</h1>
          <p className="translated-title" lang="en">{article.title}</p>
          <p className="page-lede">{article.summary}</p>
          <p className="mono detail-meta"><time dateTime={article.date}>{formatDate(article.date)}</time> · {article.minutes} 分钟 · EN 正文</p>
        </header>
        <div className="reading-grid">
          <div className="prose" lang="en" dangerouslySetInnerHTML={{ __html: article.html }} />
          <aside className="toc">
            <nav aria-label="文章目录">
              <h2 className="eyebrow"><span className="index-mark" aria-hidden="true" />正文目录</h2>
              <ul lang="en">{article.headings.map(({ id, label, level }) => <li key={id} data-level={level}><a href={`#${id}`}>{label}</a></li>)}</ul>
            </nav>
          </aside>
        </div>
      </article>
    </div>
  );
}
