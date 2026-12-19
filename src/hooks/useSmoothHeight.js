import { useEffect, useLayoutEffect, useRef } from "react";

// Cuando cambia `key` (un filtro, una pestaña), el contenedor pasa del alto viejo
// al nuevo con una transición en vez de saltar.
export function useSmoothHeight(key) {
  const ref = useRef(null);
  const height = useRef(null);
  const animation = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const from = height.current;
    animation.current?.cancel();
    const to = el.offsetHeight;
    height.current = to;

    if (from === null || from === to) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    animation.current = el.animate(
      [
        { height: `${from}px`, overflow: "hidden" },
        { height: `${to}px`, overflow: "hidden" },
      ],
      { duration: 380, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
    );
  }, [key]);

  useEffect(() => {
    const el = ref.current;
    const observer = new ResizeObserver(() => {
      height.current = el.offsetHeight;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
