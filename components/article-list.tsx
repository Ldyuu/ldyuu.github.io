"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import type { Article } from "@/content/articles";
import { formatDate } from "@/lib/date";

type ArticleSummary = Article & { minutes: number };

export function ArticleRows({ entries }: { entries: readonly ArticleSummary[] }) {
  return (
    <ul className="article-list">
      {entries.map((article) => (
        <li key={article.slug}>
          <Link href={`/writing/${article.slug}/`} className="article-row">
            <time className="mono" dateTime={article.date}>{formatDate(article.date)}</time>
            <div><h3>{article.title}</h3><p>{article.summary}</p></div>
            <span className="mono reading-time">{article.minutes} min read</span>
            <ChevronRight size={17} className="article-chevron" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ArticleArchive({ entries }: { entries: readonly ArticleSummary[] }) {
  const [tag, setTag] = useState("All");
  const tags = ["All", ...new Set(entries.flatMap((article) => article.tags))];
  const filtered = tag === "All" ? entries : entries.filter((article) => article.tags.includes(tag));
  const groups = Object.groupBy(filtered, (article) => article.date.slice(0, 4));

  return (
    <>
      <div className="filters archive-filters" role="group" aria-label="Filter articles by tag">
        {tags.map((item) => <button type="button" key={item} aria-pressed={tag === item} onClick={() => setTag(item)}>{item}</button>)}
      </div>
      <p className="sr-only" aria-live="polite">{filtered.length} articles</p>
      {Object.entries(groups).sort(([a], [b]) => b.localeCompare(a)).map(([year, yearEntries]) => (
        <section className="archive-year" aria-labelledby={`year-${year}`} key={year}>
          <h2 id={`year-${year}`} className="mono">{year}</h2>
          <ArticleRows entries={yearEntries ?? []} />
        </section>
      ))}
    </>
  );
}
