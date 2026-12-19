// Cursor con forma de rombo. Solo se activa con mouse: en pantallas táctiles
// no se dibuja y el sistema conserva su comportamiento normal.
import { useEffect, useRef } from "react";

const CLICKABLE = "a, button:not(:disabled), [role='button']";

export default function CustomCursor() {
  const curRef = useRef(null);

  useEffect(() => {
    const cur = curRef.current;
    const root = document.documentElement;
    const pulse = document.createElement("div");
    pulse.className = "cursor-pulse";
    document.body.appendChild(pulse);

    // Mientras se arrastra la barra de scroll no se dibuja
    let draggingScrollbar = false;

    const hide = () => cur.classList.remove("is-visible");

    const onMove = (e) => {
      if (draggingScrollbar) return;
      cur.style.transform = `translate(${e.clientX - 6}px, ${e.clientY - 6}px)`;
      cur.classList.add("is-visible");
    };

    const onOver = (e) => {
      cur.classList.toggle("is-hover", Boolean(e.target.closest?.(CLICKABLE)));
    };

    const onDown = (e) => {
      // clientWidth excluye la barra de scroll
      if (e.clientX >= root.clientWidth) {
        draggingScrollbar = true;
        hide();
        return;
      }
      pulse.style.left = `${e.clientX}px`;
      pulse.style.top = `${e.clientY}px`;
      pulse.style.animation = "none";
      void pulse.offsetWidth;
      pulse.style.animation = "dpulse 0.4s ease-out forwards";
    };

    const onUp = () => (draggingScrollbar = false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    root.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      root.removeEventListener("mouseleave", hide);
      pulse.remove();
    };
  }, []);

  return (
    <div ref={curRef} className="diamond-cursor" aria-hidden="true">
      <div />
    </div>
  );
}
