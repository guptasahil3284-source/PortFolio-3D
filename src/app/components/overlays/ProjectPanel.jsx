"use client";

import { useScene } from "@/app/lib/sceneContext";
import { playUIClick } from "@/app/lib/audio";

export default function ProjectPanel() {
  const { selectedProject, setSelectedProject } = useScene();
  const visible = !!selectedProject;

  if (!selectedProject) return <div className="project-panel" />;

  return (
    <div className={`project-panel ${visible ? "visible" : ""}`}>
      <button
        className="project-panel-close"
        onClick={() => { playUIClick(); setSelectedProject(null); }}
      >
        ✕
      </button>

      <div className="project-panel-emoji">{selectedProject.emoji}</div>
      <h2 className="project-panel-name">{selectedProject.name}</h2>
      <p className="project-panel-tagline">{selectedProject.tagline}</p>
      <p className="project-panel-desc">{selectedProject.description}</p>

      <div className="project-tech-list">
        {selectedProject.tech.map((t) => (
          <span key={t} className="project-tech-tag">{t}</span>
        ))}
      </div>

      <ul className="project-features">
        {selectedProject.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <div className="project-panel-actions">
        {selectedProject.github && (
          <a
            href={selectedProject.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}
          >
            ⌥ GitHub
          </a>
        )}
        {selectedProject.demo && (
          <a
            href={selectedProject.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}
          >
            ▶ Live Demo
          </a>
        )}
      </div>
    </div>
  );
}
