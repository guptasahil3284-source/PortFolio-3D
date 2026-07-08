"use client";

import { useScene } from "@/app/lib/sceneContext";
import { playUIClick } from "@/app/lib/audio";

export default function SkillDetailPanel() {
  const { selectedSkill, setSelectedSkill } = useScene();
  const visible = !!selectedSkill;

  if (!selectedSkill) return <div className="skill-detail-panel" />;

  return (
    <div className={`skill-detail-panel ${visible ? "visible" : ""}`}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span style={{ fontSize: "1.5rem" }}>{selectedSkill.icon}</span>
          <span className="skill-detail-name">{selectedSkill.name}</span>
        </div>
        <button
          style={{ color: "var(--gray)", cursor: "pointer", fontSize: "1.2rem", background: "none", border: "none" }}
          onClick={() => { playUIClick(); setSelectedSkill(null); }}
        >
          ✕
        </button>
      </div>

      <div className="skill-detail-meta">
        <span>📅 {selectedSkill.years}y experience</span>
        <span>🚀 {selectedSkill.projects} projects</span>
        <span>📂 {selectedSkill.category}</span>
      </div>

      <div className="skill-bar-wrapper">
        <div
          className="skill-bar-fill"
          style={{ width: `${selectedSkill.confidence}%` }}
        />
      </div>
      <span className="mono" style={{ fontSize: "0.75rem", color: "var(--primary)" }}>
        Confidence: {selectedSkill.confidence}%
      </span>

      <div className="skill-related" style={{ marginTop: "1rem" }}>
        {selectedSkill.related.map((tag) => (
          <span key={tag} className="skill-tag">{tag}</span>
        ))}
      </div>
    </div>
  );
}
