import { useState, useCallback, memo } from "react";
import { ExternalLink, Folder } from "lucide-react";
import { projects, areaFilters, techFilters } from "../../data/projects";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { asset } from "../../lib/asset";
import GithubIcon from "../shared/GithubIcon";

const PAGE_SIZE = 9;

const matches = (project, filter) =>
  filter === "Todos" ||
  project.category.includes(filter) ||
  // "Vue" también cubre "Vue 3"
  project.tech.some((t) => t === filter || t.startsWith(filter + " "));

export default function Projects({ onSelect }) {
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [expanded, setExpanded] = useState(false);
  const ref = useScrollReveal();

  const filtered = projects.filter((p) => matches(p, activeFilter));
  const visible = expanded ? filtered : filtered.slice(0, PAGE_SIZE);

  const selectFilter = (f) => {
    setActiveFilter(f);
    setExpanded(false);
  };

  const toggle = () => {
    if (expanded) document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    setExpanded((e) => !e);
  };

  const pills = (list) =>
    list.map((f) => (
      <button
        key={f}
        className={`filter-pill ${activeFilter === f ? "active" : ""}`}
        aria-pressed={activeFilter === f}
        onClick={() => selectFilter(f)}
      >
        <span>{f}</span>
      </button>
    ));

  return (
    <section className="section" id="projects">
      <div className="section-bg-num">03</div>
      <div className="container">
        <div className="section-header fade-in-up" ref={ref}>
          <span className="section-num">02 — proyectos</span>
          <h2 className="section-title">
            Lo que <span>construí</span>
          </h2>
        </div>

        <div className="filter-group">
          <span className="filter-label">área</span>
          <div className="projects-filters">{pills(areaFilters)}</div>
        </div>
        <div className="filter-group">
          <span className="filter-label">tech</span>
          <div className="projects-filters">{pills(techFilters)}</div>
        </div>

        <p className="projects-count" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "proyecto" : "proyectos"}
        </p>

        <div className="projects-grid">
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onSelect={onSelect} />
          ))}
        </div>

        {filtered.length > PAGE_SIZE && (
          <div className="projects-more">
            <button className="btn-secondary" onClick={toggle}>
              {expanded ? "Ver menos" : `Ver los ${filtered.length} proyectos`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function CardCover({ project }) {
  const image = project.images[0];
  if (image) {
    return (
      <div className="project-cover">
        <img src={asset(image.src)} alt="" loading="lazy" />
      </div>
    );
  }
  // Sin capturas: se muestran los primeros pasos de la arquitectura.
  return (
    <div className="project-cover project-cover-flow" aria-hidden="true">
      <div className="dot-grid" />
      {project.flow.slice(0, 3).map((step, i) => (
        <span key={i} className="flow-node">{[].concat(step).join(" / ")}</span>
      ))}
    </div>
  );
}

const ProjectCard = memo(function ProjectCard({ project, index, onSelect }) {
  const ref = useScrollReveal(0.1);
  const handleClick = useCallback(() => onSelect(project), [project, onSelect]);

  return (
    <div
      className="project-card fade-in-up"
      ref={ref}
      style={{ transitionDelay: `${(index % 3) * 0.08}s` }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <CardCover project={project} />

      <div className="project-card-header">
        <Folder size={22} className="project-card-icon" />
        <div className="project-card-links" onClick={(e) => e.stopPropagation()}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label={`Código de ${project.title}`}>
              <GithubIcon size={16} />
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" title="Live" aria-label={`Demo de ${project.title}`}>
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      <div className="project-card-year">{project.year} · {project.status}</div>
      <h3 className="project-card-title">{project.title}</h3>
      <p className="project-card-desc">{project.description}</p>

      <div className="project-card-tech">
        {project.tech.map((t) => (
          <span key={t} className="tech-tag">{t}</span>
        ))}
      </div>
    </div>
  );
});
