import Contact from '../components/Contact';
import { projects } from '../data/content';

export default function Projects() {
  return (
    <>
      <section className="page-heading">
        <h1>projects<span className="accent">.</span></h1>
        <p>a few things i've built — web apps, apis, and one small experiment with prediction.</p>
      </section>

      <section className="project-list">
        {projects.map((project, index) => (
          <article className="project-entry" key={project.name}>
            <span className="project-index">0{index + 1}</span>
            <h2>{project.name}</h2>
            <p>{project.description}</p>
            <div className="project-tags">
              {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
            {(project.live || project.source) && (
              <div className="project-links">
                {project.live && <a href={project.live} target="_blank" rel="noreferrer">view live ↗</a>}
                {project.source && <a href={project.source} target="_blank" rel="noreferrer">source ↗</a>}
              </div>
            )}
          </article>
        ))}
      </section>

      <Contact />
    </>
  );
}
