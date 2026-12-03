"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categories, projects, type Project } from "@/content/projects";
import { ProjectArt } from "./project-art";
import { SectionHeading } from "./section-heading";
import { ChamferCard, CornerReticle } from "./chamfer-card";

const filters = ["All", ...categories] as const;

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link href={`/work/${project.slug}/`}>
        <ChamferCard>
          <div className="project-preview">
            <ProjectArt slug={project.slug} />
            <CornerReticle />
            <span className="preview-code mono">{project.code}</span>
          </div>
          <div className="project-text">
            <p className="mono project-meta">{project.category} <span>◆</span> {project.year}</p>
            <h3 lang="en">{project.title}</h3>
            <p>{project.summary}</p>
            <div className="project-card-bottom">
              <ul className="project-tags" aria-label="技术标签">{project.tech.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              <ChevronRight aria-hidden="true" size={16} />
            </div>
          </div>
        </ChamferCard>
      </Link>
    </article>
  );
}

export function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section className="content-section" id="work" aria-labelledby="work-title">
      <div className="section-bar">
        <SectionHeading id="work-title" label="MISSION LOG" title="跃迁档案" />
        <div className="filters" role="group" aria-label="筛选项目分类">
          {filters.map((item) => <button key={item} type="button" aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} 个项目</p>
      <div className="project-grid">
        {shown.map((project) => <ProjectCard project={project} key={project.slug} />)}
      </div>
    </section>
  );
}
