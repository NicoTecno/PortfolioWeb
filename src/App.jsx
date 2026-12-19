import { useState, useCallback, useEffect, useRef } from "react";
import "./index.css";
import CustomCursor from "./components/shared/CustomCursor";
import ProjectModal from "./components/shared/ProjectModal";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Labs from "./components/Labs/Labs";
import Concepts from "./components/Concepts/Concepts";
import TechStack from "./components/TechStack/TechStack";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const closing = useRef(false);

  // Abrir suma una entrada al historial: "Atrás" (en el celular) cierra el modal y no el sitio
  const openProject = useCallback((project) => {
    window.history.pushState({ modal: true }, "");
    setSelectedProject(project);
  }, []);
  const closeModal = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    window.history.back();
  }, []);

  useEffect(() => {
    const onPop = () => {
      closing.current = false;
      setSelectedProject(null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // El contenido lo pinta React: hay que ir a la sección de la URL a mano
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    // Se espera a las tipografías: al cargar cambian los altos y la sección quedaría corrida
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    go();
    document.fonts.ready.then(go);
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <div className="divider" />
        <About />
        <div className="divider" />
        <Projects onSelect={openProject} />
        <div className="divider" />
        <Labs onSelect={openProject} />
        <div className="divider" />
        <Concepts onSelect={openProject} />
        <div className="divider" />
        <TechStack />
        <div className="divider" />
        <Education />
        <div className="divider" />
        <Contact />
      </main>
      <Footer />
      {selectedProject && <ProjectModal project={selectedProject} onClose={closeModal} />}
    </>
  );
}
