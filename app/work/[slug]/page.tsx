import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { ProjectArt } from "@/components/project-art";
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
      <Link href="/#work" className="back-link">Selected work</Link>
      <article>
        <header className="detail-header">
          <p className="eyebrow"><span className="index-mark" aria-hidden="true" />{project.category} · {project.year} · Concept study</p>
          <h1 className="page-title">{project.title}</h1>
          <p className="page-lede">{project.summary}</p>
        </header>
        <div className="case-art"><ProjectArt slug={project.slug} /></div>
        <div className="case-copy">
          <section><h2>The problem</h2><p>{project.problem}</p></section>
          <section><h2>Design & architecture</h2><p>{project.approach}</p></section>
        </div>
        <section className="case-outcomes">
          <h2>Study outcomes</h2>
          <dl>{project.outcomes.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </section>
        <section className="case-reference">
          <h2>Open-source reference</h2>
          <p>{project.reference}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} />Reference demo</a>
            <a className="button button-outline" href={project.repository} target="_blank" rel="noreferrer"><Github size={16} />Reference repository</a>
          </div>
        </section>
      </article>
    </div>
  );
}
