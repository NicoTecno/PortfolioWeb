import { useState, useCallback } from "react";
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
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <div className="divider" />
        <About />
        <div className="divider" />
        <Projects onSelect={setSelectedProject} />
        <div className="divider" />
        <Labs onSelect={setSelectedProject} />
        <div className="divider" />
        <Concepts onSelect={setSelectedProject} />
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
