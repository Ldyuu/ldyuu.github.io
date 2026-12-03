import Link from "next/link";
import { BookOpen } from "lucide-react";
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
      <About />
      <section id="writing" className="content-section" aria-labelledby="writing-title">
        <div className="section-bar">
          <SectionHeading id="writing-title" label="DATA BANK" title="智库档案" />
          <Link className="button button-outline" href="/writing/"><BookOpen size={16} />完整归档</Link>
        </div>
        <ArticleRows entries={archive} />
      </section>
      <Contact />
    </div>
  );
}
