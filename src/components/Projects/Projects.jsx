import { useState, useCallback, useRef, memo } from "react";
import { ExternalLink, Folder } from "lucide-react";
import { projects, areaFilters, techFilters } from "../../data/projects";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { useSmoothHeight } from "../../hooks/useSmoothHeight";
import FilterRow from "../shared/FilterRow";
import { asset } from "../../lib/asset";
import GithubIcon from "../shared/GithubIcon";

const ALL_AREAS = "Todos";
const ALL_TECH = "Todas";
// En pantallas chicas cada tarjeta ocupa casi toda la pantalla: se muestran menos
const PAGE_SIZE = window.matchMedia("(max-width: 600px)").matches ? 6 : 9;

const matches = (project, area, tech) =>
  (area === ALL_AREAS || project.category.includes(area)) &&
  // "Vue" también cubre "Vue 3"
  (tech === ALL_TECH || project.tech.some((t) => t === tech || t.startsWith(tech + " ")));

const count = (area, tech) => projects.filter((p) => matches(p, area, tech)).length;

export default function Projects({ onSelect }) {
  const [area, setArea] = useState(ALL_AREAS);
  const [tech, setTech] = useState(ALL_TECH);
  const [expanded, setExpanded] = useState(false);
  const ref = useScrollReveal();
  const filtersRef = useRef(null);
  const listRef = useSmoothHeight(`${area}|${tech}|${expanded}`);

  const filtered = projects.filter((p) => matches(p, area, tech));
  const visible = expanded ? filtered : filtered.slice(0, PAGE_SIZE);
  const filtering = area !== ALL_AREAS || tech !== ALL_TECH;

  const select = (setter) => (value) => {
    setter(value);
    setExpanded(false);
  };

  const clear = () => {
    setArea(ALL_AREAS);
    setTech(ALL_TECH);
    setExpanded(false);
  };

  const toggle = () => {
    // Al achicar la lista, volver a los filtros si quedaron arriba de la pantalla
    if (expanded && filtersRef.current.getBoundingClientRect().top < 0) {
      filtersRef.current.scrollIntoView({ behavior: "smooth" });
    }
    setExpanded((e) => !e);
  };

  return (
    <section className="section" id="projects">
      <div className="section-bg-num">02</div>
      <div className="container">
        <div className="section-header fade-in-up" ref={ref}>
          <span className="section-num">02 — proyectos</span>
          <h2 className="section-title">
            Lo que <span>construí</span>
          </h2>
        </div>

        <div className="filters-block" ref={filtersRef}>
          <div className="filter-group">
            <span className="filter-label">área</span>
            <FilterRow
              options={areaFilters}
              active={area}
              onSelect={select(setArea)}
              isEmpty={(value) => count(value, tech) === 0}
            />
          </div>
          <div className="filter-group">
            <span className="filter-label">tech</span>
            <FilterRow
              options={[ALL_TECH, ...techFilters]}
              active={tech}
              onSelect={select(setTech)}
              isEmpty={(value) => count(area, value) === 0}
            />
          </div>
        </div>

        <div className="projects-count">
          <span aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "proyecto" : "proyectos"}
          </span>
          {filtering && (
            <button className="filters-clear" onClick={clear}>limpiar filtros</button>
          )}
        </div>

        <div ref={listRef}>
          <div className="projects-grid" key={`${area}|${tech}`}>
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
