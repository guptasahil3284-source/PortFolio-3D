"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useScene, SCENES } from "@/app/lib/sceneContext";
import { SKILLS } from "@/app/lib/data";
import { TECH_ICONS } from "@/app/lib/icons";
import { playUIClick } from "@/app/lib/audio";

const CATEGORIES = ["All", "Frontend", "Backend", "Salesforce", "DSA", "Tools"];

// Animated SVG circular progress ring
function ProgressRing({ pct, color, size = 80, stroke = 5 }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      {/* Track */}
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth={stroke}
      />
      {/* Progress */}
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        style={{
          transition: "stroke-dashoffset 0.9s cubic-bezier(0.4,0,0.2,1)",
          filter: `drop-shadow(0 0 6px ${color})`,
        }}
      />
    </svg>
  );
}

function SkillCard({ skill, index, isSelected, onClick }) {
  const tech = TECH_ICONS[skill.iconKey];
  const Icon = tech?.Icon;
  const color = tech?.color || skill.color;

  return (
    <div
      className={`skill-card2 ${isSelected ? "selected" : ""}`}
      style={{ "--skill-color": color, animationDelay: `${index * 0.05}s` }}
      onClick={() => { playUIClick(); onClick(skill); }}
    >
      {/* Icon container */}
      <div className="skill-card2-icon">
        {Icon
          ? <Icon size={28} color={color} />
          : <span style={{ fontSize: "1.6rem", color }}>{skill.name[0]}</span>
        }
        <div className="skill-card2-icon-bg" style={{ background: `${color}18` }} />
      </div>

      {/* Name */}
      <h4 className="skill-card2-name">{skill.name}</h4>

      {/* Mini ring */}
      <div className="skill-card2-ring">
        <ProgressRing pct={skill.confidence} color={color} size={40} stroke={3} />
        <span className="skill-card2-pct" style={{ color }}>{skill.confidence}%</span>
      </div>

      {/* Selected indicator */}
      {isSelected && <div className="skill-card2-selected-bar" style={{ background: color }} />}
    </div>
  );
}

function SkillDetailPanel({ skill }) {
  if (!skill) return <div className="skill-detail2-empty">← Select a skill</div>;

  const tech = TECH_ICONS[skill.iconKey];
  const Icon = tech?.Icon;
  const color = tech?.color || skill.color;

  // Generate hex background dots for visual flair
  const dots = useMemo(() => Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 4,
    delay: Math.random() * 2,
  })), []);

  return (
    <div className="skill-detail2" key={skill.name}>
      {/* Background dots */}
      <div className="skill-detail2-bg">
        {dots.map(d => (
          <div
            key={d.id}
            className="skill-detail2-dot"
            style={{
              left: `${d.x}%`, top: `${d.y}%`,
              width: d.size, height: d.size,
              background: color,
              animationDelay: `${d.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Icon */}
      <div className="skill-detail2-icon-wrap">
        <div className="skill-detail2-ring-wrap">
          <ProgressRing pct={skill.confidence} color={color} size={120} stroke={7} />
          <div className="skill-detail2-icon-center">
            {Icon && <Icon size={44} color={color} />}
          </div>
        </div>
        <div className="skill-detail2-icon-glow" style={{ background: `${color}30` }} />
      </div>

      {/* Name & category */}
      <h3 className="skill-detail2-name" style={{ color }}>{skill.name}</h3>
      <span className="skill-detail2-cat">{skill.category}</span>

      {/* Stats row */}
      <div className="skill-detail2-stats">
        <div className="skill-detail2-stat">
          <span className="skill-detail2-stat-val" style={{ color }}>{skill.confidence}%</span>
          <span className="skill-detail2-stat-label">Proficiency</span>
        </div>
        <div className="skill-detail2-stat-divider" />
        <div className="skill-detail2-stat">
          <span className="skill-detail2-stat-val" style={{ color }}>{skill.years}y</span>
          <span className="skill-detail2-stat-label">Experience</span>
        </div>
        <div className="skill-detail2-stat-divider" />
        <div className="skill-detail2-stat">
          <span className="skill-detail2-stat-val" style={{ color }}>{skill.projects}</span>
          <span className="skill-detail2-stat-label">Projects</span>
        </div>
      </div>

      {/* Proficiency bar */}
      <div className="skill-detail2-bar-section">
        <div className="skill-detail2-bar-label">
          <span>Confidence Level</span>
          <span style={{ color }}>{skill.confidence}%</span>
        </div>
        <div className="skill-detail2-bar-track">
          <div
            className="skill-detail2-bar-fill"
            style={{
              width: `${skill.confidence}%`,
              background: `linear-gradient(90deg, ${color}aa, ${color})`,
              boxShadow: `0 0 12px ${color}60`,
            }}
          />
        </div>
      </div>

      {/* Related tech tags */}
      <div className="skill-detail2-tags">
        {skill.related.map(t => (
          <span
            key={t}
            className="skill-detail2-tag"
            style={{ borderColor: `${color}50`, color }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SkillsShowcase() {
  const { currentScene } = useScene();
  const visible = currentScene === SCENES.SKILLS;
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState(SKILLS[0]);

  const filtered = activeFilter === "All"
    ? SKILLS
    : SKILLS.filter(s => s.category === activeFilter);

  // Reset to first of filtered when filter changes
  useEffect(() => {
    const first = filtered[0];
    if (first) setSelectedSkill(first);
  }, [activeFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`skills-showcase2 ${visible ? "visible" : ""}`}>

      {/* ── Header ── */}
      <div className="skills2-header">
        <span className="skills2-label">// TECH ARSENAL</span>
        <h2 className="skills2-title">Skills Galaxy</h2>
      </div>

      {/* ── Filter pills ── */}
      <div className="skills2-filters">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`skills2-filter ${activeFilter === cat ? "active" : ""}`}
            onClick={() => { playUIClick(); setActiveFilter(cat); }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Body ── */}
      <div className="skills2-body">
        {/* Grid */}
        <div className="skills2-grid">
          {filtered.map((skill, i) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={i}
              isSelected={selectedSkill?.name === skill.name}
              onClick={setSelectedSkill}
            />
          ))}
        </div>

        {/* Detail */}
        <SkillDetailPanel skill={selectedSkill} />
      </div>
    </div>
  );
}
