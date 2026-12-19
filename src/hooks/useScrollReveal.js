import { useEffect, useRef } from "react";

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          // Terminada la aparición se limpian clase y retraso: si no, pisan la transición del hover
          el.addEventListener("transitionend", function done(e) {
            if (e.target !== el || e.propertyName !== "transform") return;
            el.classList.remove("fade-in-up", "visible");
            el.style.transitionDelay = "";
            el.removeEventListener("transitionend", done);
          });
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
