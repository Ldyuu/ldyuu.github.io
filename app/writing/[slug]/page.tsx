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
  return pageMetadata(article.title, article.summary, `/writing/${slug}/`);
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await readArticle(slug);
  if (!article) notFound();

  return (
    <div className="shell inner-page">
      <Link className="back-link" href="/writing/">Writing archive</Link>
      <article>
        <header className="detail-header">
          <p className="eyebrow"><span className="index-mark" aria-hidden="true" />{article.tags.join(" · ")}</p>
          <h1 className="page-title">{article.title}</h1>
          <p className="page-lede">{article.summary}</p>
          <p className="mono detail-meta"><time dateTime={article.date}>{formatDate(article.date)}</time> · {article.minutes} min read</p>
        </header>
        <div className="reading-grid">
          <aside className="toc">
            <nav aria-label="Article contents">
              <h2 className="eyebrow">On this page</h2>
              <ul>{article.headings.map(({ id, label, level }) => <li key={id} data-level={level}><a href={`#${id}`}>{label}</a></li>)}</ul>
            </nav>
          </aside>
          <div className="prose" dangerouslySetInnerHTML={{ __html: article.html }} />
        </div>
      </article>
    </div>
  );
}
