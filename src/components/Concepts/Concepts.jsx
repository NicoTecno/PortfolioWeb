import { useState } from "react";
import { conceptGroups } from "../../data/concepts";
import { projects } from "../../data/projects";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import Flow from "../shared/Flow";
import FilterRow from "../shared/FilterRow";
import { useSmoothHeight } from "../../hooks/useSmoothHeight";

export default function Concepts({ onSelect }) {
  const [groupId, setGroupId] = useState(conceptGroups[0].id);
  const [itemId, setItemId] = useState(conceptGroups[0].items[0].id);
  const ref = useScrollReveal();
  const bodyRef = useScrollReveal(0.05);
  const layoutRef = useSmoothHeight(`${groupId}|${itemId}`);

  const group = conceptGroups.find((g) => g.id === groupId);
  const item = group.items.find((i) => i.id === itemId) ?? group.items[0];
  const related = item.projects.map((id) => projects.find((p) => p.id === id)).filter(Boolean);

  const selectGroup = (g) => {
    setGroupId(g.id);
    setItemId(g.items[0].id);
  };

  return (
    <section className="section" id="concepts">
      <div className="section-bg-num">04</div>
      <div className="container">
        <div className="section-header fade-in-up" ref={ref}>
          <span className="section-num">04 — arquitecturas y conceptos</span>
          <h2 className="section-title">
            Lo que <span>entendí</span>
          </h2>
          <p className="section-sub">
            Cómo funciona cada enfoque, qué gano y qué pago al usarlo, y en qué proyecto lo probé.
          </p>
        </div>

        <FilterRow
          options={conceptGroups.map((g) => g.title)}
          active={group.title}
          onSelect={(title) => selectGroup(conceptGroups.find((g) => g.title === title))}
        />

        <div ref={layoutRef}>
        <div className="concepts-layout fade-in-up" ref={bodyRef}>
          <div className="concepts-list">
            {group.items.map((i) => (
              <button
                key={i.id}
                className={`concept-option ${i.id === item.id ? "active" : ""}`}
                aria-pressed={i.id === item.id}
                onClick={() => setItemId(i.id)}
              >
                {i.name}
              </button>
            ))}
          </div>

          <div className="concept-panel">
            <h3 className="concept-title">{item.name}</h3>
            <p className="concept-summary">{item.summary}</p>
            <Flow steps={item.flow} />

            <div className="concept-tradeoffs">
              <div>
                <h4 className="modal-subtitle">A favor</h4>
                <ul className="modal-highlights">{item.pros.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <h4 className="modal-subtitle">En contra</h4>
                <ul className="modal-highlights cons">{item.cons.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>

            {item.when && <p className="concept-when">{item.when}</p>}

            {related.length > 0 && (
              <div className="chip-row">
                {related.map((p) => (
                  <button key={p.id} className="chip" onClick={() => onSelect(p)}>{p.title}</button>
                ))}
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
