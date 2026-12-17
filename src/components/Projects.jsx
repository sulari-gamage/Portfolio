import { projects } from "../data/projects";

// A reusable card: one is shown for every project in data/projects.js
function ProjectCard({ title, subtitle, description, contribution, tech, github, live, status }) {
  return (
    <article className="card project-card">
      <div className="project-head">
        <h3>{title}</h3>
        {status && <span className="badge">{status}</span>}
      </div>
      <p className="project-subtitle">{subtitle}</p>
      <p>{description}</p>
      {contribution && (
        <p className="contribution">
          <strong>My role: </strong>
          {contribution}
        </p>
      )}
      <div className="tags">
        {tech.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
      {(github || live) && (
        <div className="project-links">
          {github && <a href={github} target="_blank" rel="noreferrer">GitHub →</a>}
          {live && <a href={live} target="_blank" rel="noreferrer">Live demo →</a>}
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
