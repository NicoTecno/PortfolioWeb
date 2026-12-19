import { useEffect, useRef } from "react";
import { ExternalLink, X } from "lucide-react";
import GithubIcon from "./GithubIcon";
import Carousel from "./Carousel";
import Flow from "./Flow";

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      // El foco no sale del diálogo
      const items = dialogRef.current.querySelectorAll("button, a[href]");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={dialogRef} className="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <div>
            <div className="modal-meta">{project.year} · {project.status}</div>
            <h2 className="modal-title" id="modal-title">{project.title}</h2>
          </div>
          <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {project.images.length > 0 && <Carousel key={project.id} images={project.images} />}

          <p className="modal-desc">{project.description}</p>

          {project.highlights.length > 0 && (
            <>
              <h3 className="modal-subtitle">Qué tiene adentro</h3>
              <ul className="modal-highlights">
                {project.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </>
          )}

          {project.flow.length > 0 && (
            <>
              <h3 className="modal-subtitle">Arquitectura</h3>
              <Flow steps={project.flow} />
            </>
          )}

          <div className="modal-tech">
            {project.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}
          </div>

          <div className="modal-actions">
            {project.github && (
              <a className="btn-secondary" href={project.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon size={14} />
                Ver en GitHub
              </a>
            )}
            {project.live && (
              <a className="btn-primary" href={project.live} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} />
                Ver en vivo
              </a>
            )}
            {!project.github && <span className="modal-note">Código todavía no publicado</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
