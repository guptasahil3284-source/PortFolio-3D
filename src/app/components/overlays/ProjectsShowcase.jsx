"use client";

import { useState, useEffect, useRef } from "react";
import { useScene, SCENES } from "@/app/lib/sceneContext";
import { PROJECTS } from "@/app/lib/data";
import { TECH_ICONS } from "@/app/lib/icons";
import { playUIClick } from "@/app/lib/audio";

function TechBadge({ iconKey, label }) {
  const tech = TECH_ICONS[iconKey];
  if (!tech) return <span className="proj2-badge">{label}</span>;
  const { Icon, color } = tech;
  return (
    <span className="proj2-badge" style={{ "--badge-color": color }}>
      <Icon size={12} color={color} />
      <span>{label || tech.label}</span>
    </span>
  );
}

function FeaturedProject({ project }) {
  if (!project) return null;
  return (
    <div
      className="proj2-featured"
      style={{ "--feat-color": project.color, "--feat-color2": project.accentColor || project.color }}
      key={project.id}
    >
      {/* Gradient banner */}
      <div
        className="proj2-featured-banner"
        style={{
          background: `linear-gradient(135deg, ${project.color}22, ${project.accentColor || project.color}11)`,
          borderBottom: `1px solid ${project.color}30`,
        }}
      >
        <span className="proj2-feat-num">{project.number}</span>
        <span className="proj2-feat-emoji">{project.emoji}</span>
        <div className="proj2-feat-banner-glow" style={{ background: project.color }} />
      </div>

      {/* Content */}
      <div className="proj2-featured-body">
        <div>
          <h2 className="proj2-feat-name">{project.name}</h2>
          <p className="proj2-feat-tagline" style={{ color: project.color }}>{project.tagline}</p>
        </div>

        <p className="proj2-feat-desc">{project.description}</p>

        {/* Tech stack */}
        <div className="proj2-feat-tech">
          {project.techIcons.map((k, i) => (
            <TechBadge key={i} iconKey={k} label={project.tech[i]} />
          ))}
        </div>

        {/* Features */}
        <div className="proj2-feat-features">
          {project.features.map(f => (
            <div key={f} className="proj2-feat-feature">
              <span className="proj2-feat-check" style={{ color: project.color }}>✓</span>
              <span>{f}</span>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="proj2-feat-actions">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="proj2-feat-btn secondary"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="proj2-feat-btn primary"
              style={{ background: `linear-gradient(135deg, ${project.color}, ${project.accentColor || project.color})` }}
            >
              ▶ Live Demo
            </a>
          )}
        </div>
      </div>

      {/* Subtle glow overlay */}
      <div className="proj2-featured-glow" style={{ background: `radial-gradient(ellipse at 30% 60%, ${project.color}15, transparent 70%)` }} />
    </div>
  );
}

function ProjectListItem({ project, index, isActive, onClick }) {
  return (
    <div
      className={`proj2-list-item ${isActive ? "active" : ""}`}
      style={{ "--item-color": project.color }}
      onClick={() => { playUIClick(); onClick(index); }}
    >
      {/* Active indicator bar */}
      <div className="proj2-list-bar" style={{ background: project.color }} />

      <div className="proj2-list-content">
        <div className="proj2-list-header">
          <span className="proj2-list-emoji">{project.emoji}</span>
          <div>
            <h4 className="proj2-list-name">{project.name}</h4>
            <p className="proj2-list-tagline" style={{ color: project.color }}>{project.tagline}</p>
          </div>
          <span className="proj2-list-num">{project.number}</span>
        </div>
      </div>

      {/* Hover glow */}
      <div className="proj2-list-glow" style={{ background: `linear-gradient(90deg, ${project.color}10, transparent)` }} />
    </div>
  );
}

export default function ProjectsShowcase() {
  const { currentScene } = useScene();
  const visible = currentScene === SCENES.PROJECTS;
  const [activeIndex, setActiveIndex] = useState(0);
  const autoRef = useRef();

  // Auto-cycle
  useEffect(() => {
    if (!visible) return;
    autoRef.current = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % PROJECTS.length);
    }, 5500);
    return () => clearInterval(autoRef.current);
  }, [visible]);

  const handleSelect = (index) => {
    clearInterval(autoRef.current);
    setActiveIndex(index);
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <div className={`projects-showcase2 ${visible ? "visible" : ""}`}>

      {/* ── Header ── */}
      <div className="proj2-header">
        <div>
          <span className="proj2-header-label">// MY WORK</span>
          <h2 className="proj2-header-title">Featured Projects</h2>
        </div>
        {/* Progress dots */}
        <div className="proj2-header-dots">
          {PROJECTS.map((p, i) => (
            <button
              key={i}
              className={`proj2-hdot ${i === activeIndex ? "active" : ""}`}
              style={i === activeIndex ? { background: p.color, boxShadow: `0 0 8px ${p.color}` } : {}}
              onClick={() => handleSelect(i)}
            />
          ))}
        </div>
      </div>

      {/* ── Main layout ── */}
      <div className="proj2-layout">
        {/* Featured left panel */}
        <FeaturedProject project={activeProject} />

        {/* Right list */}
        <div className="proj2-list">
          <p className="proj2-list-heading">All Projects</p>
          {PROJECTS.map((p, i) => (
            <ProjectListItem
              key={p.id}
              project={p}
              index={i}
              isActive={i === activeIndex}
              onClick={handleSelect}
            />
          ))}

          {/* Auto-cycle progress */}
          <div className="proj2-autocycle">
            <div
              className="proj2-autocycle-bar"
              style={{ background: activeProject?.color }}
              key={activeIndex}
            />
          </div>
          <p className="proj2-autocycle-label">Auto-cycling every 5.5s</p>
        </div>
      </div>
    </div>
  );
}
