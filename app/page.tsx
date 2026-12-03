import Link from "next/link";
import { About } from "@/components/about";
import { ArticleRows } from "@/components/article-list";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";
import { SectionHeading } from "@/components/section-heading";
import { articleIndex } from "@/lib/markdown";

export const metadata = {
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
};

export default async function HomePage() {
  const archive = await articleIndex();
  return (
    <div className="shell">
      <Hero />
      <ProjectGrid />
      <section id="writing" className="content-section" aria-labelledby="writing-title">
        <div className="section-bar">
          <SectionHeading id="writing-title" label="Journal" title="Writing" />
          <Link className="button button-outline" href="/writing/">Browse archive</Link>
        </div>
        <ArticleRows entries={archive} />
      </section>
      <About />
      <Contact />
    </div>
  );
}
