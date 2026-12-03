import Link from "next/link";
import { Plus, Sparkle } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { skills, timeline } from "@/content/profile";
import { projects } from "@/content/projects";
import { ChamferCard } from "./chamfer-card";

function SkillMatrix() {
  return (
    <div>
      <h3 className="eyebrow about-label">行迹 / TRACES</h3>
      <div className="skill-matrix">
        {skills.map((skill, index) => (
          <details name="trace-matrix" open={index === 0} key={skill.category}>
            <summary><Sparkle size={16} /><span><strong>{skill.title}</strong><span className="mono">{skill.category}</span></span><Plus className="skill-plus" size={16} /></summary>
            <div className="skill-details">
              <p><strong>{skill.level}</strong><span>{skill.tools}</span></p>
              <p>{skill.practice}</p>
              <Link href={`/work/${skill.project}/`}>关联任务 · {projects.find(({ slug }) => slug === skill.project)?.title}</Link>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section className="content-section" id="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" label="TRACES & TIMELINE" title="行迹历程" />
      <div className="about-grid">
        <SkillMatrix />
        <ChamferCard className="timeline-panel">
          <h3 className="eyebrow about-label">开拓历程 · 示例履历</h3>
          <ol className="timeline">
            {timeline.map(({ period, title, detail }) => (
              <li key={period}><span className="mono">{period}</span><h4>{title}</h4><p>{detail}</p></li>
            ))}
          </ol>
        </ChamferCard>
      </div>
    </section>
  );
}
