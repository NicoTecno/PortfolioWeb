import { useState } from "react";
import { techGroups } from "../../data/techStack";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const ALL = "Todo";

export default function TechStack() {
  const [active, setActive] = useState(ALL);
  const ref = useScrollReveal();
  const groups = active === ALL ? techGroups : techGroups.filter((g) => g.group === active);

  return (
    <section className="section" id="tech" style={{ background: "var(--bg-secondary)" }}>
      <div className="section-bg-num">06</div>
      <div className="container">
        <div className="section-header fade-in-up" ref={ref}>
          <span className="section-num">05 — tecnologías y herramientas</span>
          <h2 className="section-title">
            Mi <span>stack</span>
          </h2>
        </div>

        <div className="projects-filters">
          {[ALL, ...techGroups.map((g) => g.group)].map((name) => (
            <button
              key={name}
              className={`filter-pill ${active === name ? "active" : ""}`}
              aria-pressed={active === name}
              onClick={() => setActive(name)}
            >
              <span>{name}</span>
            </button>
          ))}
        </div>

        {groups.map((group) => <TechGroup key={group.group} group={group} />)}
      </div>
    </section>
  );
}

function TechGroup({ group }) {
  const ref = useScrollReveal(0.05);

  return (
    <div className="tech-group fade-in-up" ref={ref}>
      <h3 className="filter-label">{group.group}</h3>
      <div className="tech-grid">
        {group.items.map((tech) => (
          <div key={tech.name} className="tech-item">
            <span className="tech-item-icon" aria-hidden="true">{tech.icon}</span>
            <div className="tech-item-name">{tech.name}</div>
            {tech.note && <div className="tech-item-category">{tech.note}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
