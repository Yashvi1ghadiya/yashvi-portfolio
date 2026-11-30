export default function ProjectCard({ project, index }) {
  return (
    <article className={`project-card tone-${project.tone || 'clay'}`} data-reveal>
      <div className="project-preview" aria-hidden="true">
        <span className="preview-number">0{index + 1}</span>
        <span className="preview-shape one" />
        <span className="preview-shape two" />
        <span className="preview-shape three" />
        <span className="preview-line" />
      </div>
      <div className="project-body">
        <span className="project-kind">{project.kind}</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="chips">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
    </article>
  );
}
