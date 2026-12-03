import { Activity, BookOpen, Circle, PanelsTopLeft, Settings2 } from "lucide-react";

function FieldnotesArt() {
  return (
    <div className="art-window docs-window">
      <div className="art-bar"><BookOpen size={12} /> Fieldnotes <span>Documentation</span></div>
      <div className="docs-layout">
        <div className="docs-sidebar"><b>GET STARTED</b><span>Introduction</span><span>Installation</span><span>Configuration</span><b>REFERENCE</b><span>API overview</span></div>
        <div className="docs-paper"><span className="art-kicker">GET STARTED</span><strong>Build your first<br />workspace.</strong><div className="art-line" /><div className="art-line short" /><code>npm create fieldnotes</code></div>
      </div>
    </div>
  );
}

const volume = [26, 39, 31, 49, 45, 38, 60, 54, 68, 49, 58, 77, 65, 84, 71, 89, 73, 80, 95, 87, 69, 81, 92, 83];

function TraceArt() {
  return (
    <div className="art-window trace-window">
      <div className="art-bar"><Activity size={12} /> Trace <span>Last 24 hours</span></div>
      <div className="trace-body">
        <span className="art-kicker">REQUEST VOLUME</span>
        <strong>24,806</strong>
        <div className="trace-chart">
          {volume.map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
        </div>
        <div className="trace-axis"><span>00:00</span><span>08:00</span><span>16:00</span><span>24:00</span></div>
      </div>
    </div>
  );
}

function SyntaxArt() {
  return (
    <div className="art-window syntax-window">
      <div className="art-bar"><PanelsTopLeft size={12} /> Syntax Studies <span>theme.ts</span></div>
      <div className="syntax-body"><span>// Palette by role</span><p><b>const</b> theme = {"{"}</p><p> surface: <i>&quot;paper&quot;</i>,</p><p> ink: <i>&quot;graphite&quot;</i>,</p><p> signal: <i>&quot;oxide&quot;</i>,</p><p>{"}"};</p></div>
    </div>
  );
}

function CommonFormArt() {
  return (
    <div className="art-window form-window">
      <div className="art-bar"><Settings2 size={12} /> Common Form <span>Settings</span></div>
      <div className="art-form-body"><span className="art-kicker">PREFERENCES</span><strong>Notifications</strong><div><span>Weekly summary</span><i /></div><div><span>Product updates</span><Circle size={12} /></div></div>
    </div>
  );
}

const artwork = {
  fieldnotes: FieldnotesArt,
  trace: TraceArt,
  "syntax-studies": SyntaxArt,
  "common-form": CommonFormArt,
};

export function ProjectArt({ slug }: { slug: keyof typeof artwork }) {
  const Art = artwork[slug];
  return <div className={`project-art art-${slug}`} aria-hidden="true"><Art /></div>;
}
