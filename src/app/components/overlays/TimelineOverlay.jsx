"use client";

import { useScene, SCENES } from "@/app/lib/sceneContext";
import { TIMELINE, EXPERIENCE } from "@/app/lib/data";

export default function TimelineOverlay() {
  const { currentScene, activeTimelineIndex, setActiveTimelineIndex } = useScene();
  const visible = currentScene === SCENES.TIMELINE;
  const item = TIMELINE[activeTimelineIndex] || TIMELINE[0];

  return (
    <div className={`timeline-wrapper ${visible ? "visible" : ""}`}>
      {/* Left: Milestone display */}
      <div className="timeline-milestone-panel">
        <div className="timeline-year">{item.year}</div>
        <h2 className="timeline-label">
          {item.icon} {item.label}
        </h2>
        <p className="timeline-desc">{item.desc}</p>

        {/* Navigation dots */}
        <div className="timeline-dots">
          {TIMELINE.map((t, i) => (
            <button
              key={`tl-dot-${i}`}
              className={`timeline-dot ${i === activeTimelineIndex ? "active" : ""}`}
              onClick={() => setActiveTimelineIndex(i)}
              aria-label={`Go to ${t.label}`}
            />
          ))}
        </div>
      </div>

      {/* Right: Experience cards */}
      <div className="timeline-experience-panel">
        <p className="timeline-exp-heading">
          <span className="timeline-exp-label">// WORK EXPERIENCE</span>
        </p>
        <div className="timeline-exp-list">
          {EXPERIENCE.map((exp, i) => (
            <div
              key={`exp-${i}-${exp.company}`}
              className="timeline-exp-card"
              style={{ "--exp-color": exp.color, animationDelay: `${i * 0.12}s` }}
            >
              {/* Top accent */}
              <div className="timeline-exp-topbar" style={{ background: exp.color }} />

              {/* Company + role */}
              <div className="timeline-exp-header">
                <div>
                  <h4 className="timeline-exp-company">{exp.company}</h4>
                  <p className="timeline-exp-role" style={{ color: exp.color }}>{exp.role}</p>
                </div>
                <span className="timeline-exp-duration">{exp.duration}</span>
              </div>

              {/* Description */}
              <p className="timeline-exp-desc">{exp.desc}</p>

              {/* Tech tags */}
              <div className="timeline-exp-tags">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="timeline-exp-tag"
                    style={{ color: exp.color, borderColor: `${exp.color}40`, background: `${exp.color}10` }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Glow */}
              <div className="timeline-exp-glow" style={{ background: `radial-gradient(ellipse at 100% 0%, ${exp.color}12, transparent 60%)` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

