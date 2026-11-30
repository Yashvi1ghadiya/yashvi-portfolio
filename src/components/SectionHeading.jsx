export default function SectionHeading({ index, label, title }) {
  return (
    <div className="section-heading" data-reveal>
      <div className="section-eyebrow"><span>{index}</span><span className="rule" /><span>{label}</span></div>
      <h2>{title}<span>.</span></h2>
    </div>
  );
}
