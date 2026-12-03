import { SectionHeading } from "./section-heading";
import { timeline, toolbox } from "@/content/profile";

export function About() {
  return (
    <section className="content-section" id="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" label="Profile" title="About me" />
      <div className="about-grid">
        <div>
          <p className="about-statement">Good interfaces make complexity feel manageable.</p>
          <p>I work from first sketches through production code. I care about the details that make a product easier to use and maintain: some well-chosen type, meaningful states, and a layout that stays clear when the content changes.</p>
          <h3 className="eyebrow about-label">Toolbox</h3>
          <dl className="toolbox">
            {toolbox.map(({ label, tools }) => <div key={label}><dt>{label}</dt><dd>{tools}</dd></div>)}
          </dl>
        </div>
        <div>
          <h3 className="eyebrow about-label">Experience & education · Sample profile</h3>
          <ol className="timeline">
            {timeline.map(({ period, title, detail }) => (
              <li key={period}><span className="mono">{period}</span><h4>{title}</h4><p>{detail}</p></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
