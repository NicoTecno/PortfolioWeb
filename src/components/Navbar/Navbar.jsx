import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "sobre mí", id: "about" },
  { label: "proyectos", id: "projects" },
  { label: "labs", id: "labs" },
  { label: "arquitecturas", id: "concepts" },
  { label: "tecnologías", id: "tech" },
  { label: "educación", id: "education" },
  { label: "contacto", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const [active, setActive] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // La activa es la última sección que ya pasó el 40% de la pantalla
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = LINKS.filter(
        ({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight * 0.4
      );
      setActive(atBottom ? LINKS.at(-1).id : passed.at(-1)?.id ?? null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // El menú móvil se cierra con Escape o tocando afuera
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.type === "keydown" ? e.key === "Escape" : !navRef.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener("keydown", close);
    window.addEventListener("pointerdown", close);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("pointerdown", close);
    };
  }, [open]);

  const scrollTo = (id) => {
    setOpen(false);
    window.history.replaceState(null, "", id === "hero" ? window.location.pathname : `#${id}`);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav ref={navRef} className={`navbar ${scrolled || open ? "scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a href="#hero" className="navbar-logo" onClick={(e) => { e.preventDefault(); scrollTo("hero"); }}>
          nico<span>.dev</span>
        </a>

        <button
          className="navbar-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        <ul className={`navbar-links ${open ? "open" : ""}`}>
          {LINKS.map(({ label, id }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={active === id ? "active" : ""}
                aria-current={active === id ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(id);
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
