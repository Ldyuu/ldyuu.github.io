"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categories, projects, type Project } from "@/content/projects";
import { ProjectArt } from "./project-art";
import { SectionHeading } from "./section-heading";

const filters = ["All", ...categories] as const;

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link href={`/work/${project.slug}/`}>
        <ProjectArt slug={project.slug} />
        <div className="project-text">
          <div>
            <p className="mono project-meta">{project.category} <span>·</span> {project.year}</p>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
          </div>
          <span className="project-icon"><ChevronRight size={20} /></span>
        </div>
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
        <SectionHeading id="work-title" label="Portfolio" title="Selected work" />
        <div className="filters" role="group" aria-label="Filter work by category">
          {filters.map((item) => <button key={item} type="button" aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} projects</p>
      <div className="project-grid">
        {shown.map((project) => <ProjectCard project={project} key={project.slug} />)}
      </div>
    </section>
  );
}
