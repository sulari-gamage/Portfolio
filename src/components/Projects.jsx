import { useState } from "react";
import { LuChevronLeft, LuChevronRight, LuExternalLink } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import SectionHeader from "./SectionHeader";
import { projects } from "../data/projects";

// The big picture at the top of a project: a screenshot, or a coloured placeholder
function ProjectVisual({ project }) {
  const Icon = project.icon;

  // Mobile apps: show phone screenshots side by side
  if (project.phones && project.phones.length > 0) {
    return (
      <div className="phones" style={{ background: project.gradient }}>
        {project.phones.map((src, i) => (
          <img key={src} src={src} alt={`${project.title} screen ${i + 1}`} className="phone" loading="lazy" />
        ))}
      </div>
    );
  }

  const slug = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div className="browser">
      <div className="browser-bar">
        <span /><span /><span />
        <p>{slug}</p>
      </div>
      {project.image ? (
        <img src={project.image} alt={`${project.title} screenshot`} className="browser-img" loading="lazy" />
      ) : (
        <div className="browser-art" style={{ background: project.gradient }}>
          <Icon className="art-icon" />
          <strong>{project.title}</strong>
          <span>{project.kind}</span>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  const count = projects.length;

  const go = (step) => setIndex((index + step + count) % count);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader
          number="03"
          label="Projects"
          title="Things I've built"
          subtitle="From school platforms and mobile apps to an AI system that sorts money on its own."
        />

        <div className="project-tabs reveal">
          <div className="tabs-scroll">
            {projects.map((p, i) => (
              <button
                key={p.title}
                className={i === index ? "tab active" : "tab"}
                onClick={() => setIndex(i)}
              >
                <span className="tab-num">{String(i + 1).padStart(2, "0")}</span> {p.short}
              </button>
            ))}
          </div>
          <div className="tab-arrows">
            <button className="round-btn" onClick={() => go(-1)} aria-label="Previous project">
              <LuChevronLeft />
            </button>
            <button className="round-btn" onClick={() => go(1)} aria-label="Next project">
              <LuChevronRight />
            </button>
          </div>
        </div>

        {/* key={index} restarts the fade-in animation when the project changes */}
        <article key={index} className="card project-card">
          <ProjectVisual project={project} />

          <div className="project-body">
            <div className="project-head">
              <span className="project-count">
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
              {project.status && <span className="status-badge">{project.status}</span>}
            </div>
            <h3>{project.title}</h3>
            <p className="project-subtitle">{project.subtitle}</p>
            <p>{project.description}</p>

            {project.contribution && (
              <div className="contribution">
                <strong>My contribution</strong>
                <p>{project.contribution}</p>
              </div>
            )}

            <div className="chips">
              {project.tech.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>

            {(project.github || project.live) && (
              <div className="project-links">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost small">
                    <FaGithub /> Code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary small">
                    {project.liveLabel || "Live demo"} <LuExternalLink />
                  </a>
                )}
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
