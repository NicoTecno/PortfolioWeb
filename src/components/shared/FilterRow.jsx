// En móvil la fila se desliza: acerca el elegido sin mover la página
function reveal(button) {
  const row = button.parentElement;
  const { left, right } = button.getBoundingClientRect();
  const bounds = row.getBoundingClientRect();
  // 40px: el ancho del difuminado del borde derecho
  const delta = left < bounds.left ? left - bounds.left - 8 : Math.max(0, right - bounds.right + 40);
  if (delta) row.scrollBy({ left: delta, behavior: "smooth" });
}

// Fila de filtros. Los que no darían ningún resultado quedan apagados.
export default function FilterRow({ options, active, onSelect, isEmpty }) {
  return (
    <div className="projects-filters">
      {options.map((option) => (
        <button
          key={option}
          className={`filter-pill ${active === option ? "active" : ""}`}
          aria-pressed={active === option}
          disabled={active !== option && isEmpty?.(option)}
          onClick={(e) => {
            onSelect(option);
            reveal(e.currentTarget);
          }}
        >
          <span>{option}</span>
        </button>
      ))}
    </div>
  );
}
