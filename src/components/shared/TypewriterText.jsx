import { useEffect, useState } from "react";

const ROLES = [
  "Desarrollador Full Stack",
  "Estudiante de FIUBA",
  "Backend Developer",
  "Mobile Developer",
  "Apasionado por la tecnología",
];

export default function TypewriterText() {
  const [displayed, setDisplayed] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];

    const finished = !deleting && charIndex === current.length;

    const timeout = setTimeout(() => {
      if (finished) return setDeleting(true);
      if (deleting && charIndex === 0) {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % ROLES.length);
        return;
      }
      const next = charIndex + (deleting ? -1 : 1);
      setDisplayed(current.slice(0, next));
      setCharIndex(next);
    }, finished ? 1800 : deleting ? 45 : 75);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  return (
    <div className="hero-roles">
      <span className="typed-text">{displayed}</span>
      <span className="cursor-blink" />
    </div>
  );
}
