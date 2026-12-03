type SectionHeadingProps = { id: string; label: string; title: string; description?: string };

export function SectionHeading({ id, label, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span className="index-mark" aria-hidden="true" />{label}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
