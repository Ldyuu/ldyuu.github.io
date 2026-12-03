import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { ProjectArt } from "@/components/project-art";
import { ChamferCard, CornerReticle } from "@/components/chamfer-card";
import { pageMetadata } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.title, project.summary, `/work/${slug}/`);
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <div className="shell inner-page">
      <Link href="/#work" className="back-link">返回跃迁档案</Link>
      <article>
        <header className="detail-header">
          <p className="eyebrow"><span className="index-mark" aria-hidden="true" />任务简报 / {project.code} / {project.category} / {project.year}</p>
          <h1 className="page-title" lang="en">{project.title}</h1>
          <p className="page-lede">{project.summary}</p>
          <ul className="project-tags detail-tags" aria-label="技术标签">{project.tech.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </header>
        <ChamferCard className="case-art"><ProjectArt slug={project.slug} /><CornerReticle /></ChamferCard>
        <div className="case-copy">
          <section><h2>背景挑战</h2><p>{project.problem}</p></section>
          <section><h2>架构与设计</h2><p>{project.approach}</p></section>
        </div>
        <section className="case-outcomes">
          <h2>概念研究成果</h2>
          <dl>{project.outcomes.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </section>
        <section className="case-reference">
          <h2>开源参考</h2>
          <p>{project.reference}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} />查看示例</a>
            <a className="button button-outline" href={project.repository} target="_blank" rel="noreferrer"><Github size={16} />参考仓库</a>
          </div>
        </section>
      </article>
    </div>
  );
}
