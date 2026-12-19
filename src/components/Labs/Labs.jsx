import { labs, relatedLabs } from "../../data/labs";
import { projects } from "../../data/projects";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import Carousel from "../shared/Carousel";
import GithubIcon from "../shared/GithubIcon";

const MARK = { true: "✓", false: "○", null: "·" };

export default function Labs({ onSelect }) {
  const ref = useScrollReveal();
  const relatedRef = useScrollReveal(0.1);
  const related = relatedLabs.map((id) => projects.find((p) => p.id === id));

  return (
    <section className="section" id="labs" style={{ background: "var(--bg-secondary)" }}>
      <div className="section-bg-num">03</div>
      <div className="container">
        <div className="section-header fade-in-up" ref={ref}>
          <span className="section-num">03 — laboratorios</span>
          <h2 className="section-title">
            Lo que <span>practico</span>
          </h2>
          <p className="section-sub">
            Entornos para aprender haciendo: no son productos, son el lugar donde rompo cosas y entiendo cómo arreglarlas.
          </p>
        </div>

        <div className="labs-list">
          {labs.map((lab) => <LabCard key={lab.id} lab={lab} />)}
        </div>

        <div className="labs-related fade-in-up" ref={relatedRef}>
          <span className="filter-label">más laboratorios</span>
          <div className="chip-row">
            {related.map((p) => (
              <button key={p.id} className="chip" onClick={() => onSelect(p)}>{p.title}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LabCard({ lab }) {
  const ref = useScrollReveal(0.05);

  return (
    <article className="lab-card fade-in-up" ref={ref}>
      <div className="lab-info">
        <span className="edu-badge">{lab.status}</span>
        <h3 className="lab-title">{lab.title}</h3>
        <p className="project-card-desc">{lab.description}</p>
        <div className="project-card-tech">
          {lab.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}
        </div>
        {lab.github && (
          <a className="btn-secondary lab-link" href={lab.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon size={14} />
            Ver en GitHub
          </a>
        )}
      </div>

      <div className="lab-side">
        {lab.images.length > 0 && <Carousel images={lab.images} />}
        <div className="terminal">
          <div className="terminal-bar">
            <div className="terminal-dot red" />
            <div className="terminal-dot yellow" />
            <div className="terminal-dot green" />
            <span className="terminal-title">~/{lab.id}</span>
          </div>
          <div className="lab-tracks">
            {lab.tracks.map((track) => (
              <div key={track.name} className="lab-track">
                <div className="lab-track-name">
                  <span className="terminal-prompt">$</span> {track.name}
                  {track.progress && <em>{track.progress}</em>}
                </div>
                <ul>
                  {track.steps.map((s) => (
                    <li key={s.label} className={s.done === false ? "pending" : ""}>
                      <span aria-hidden="true">{MARK[s.done]}</span> {s.label}
                      {s.done === false && <span className="sr-only"> (pendiente)</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
