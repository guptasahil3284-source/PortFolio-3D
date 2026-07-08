"use client";

import { useScene, SCENES } from "@/app/lib/sceneContext";
import { PERSONAL } from "@/app/lib/data";

export default function AboutOverlay() {
  const { currentScene } = useScene();
  const visible = currentScene === SCENES.ABOUT;

  return (
    <div className={`about-overlay ${visible ? "visible" : ""}`}>
      <div className="about-card">
        <p className="about-greeting">// Hello, World</p>
        <h1 className="about-name">{PERSONAL.name}</h1>
        <p className="about-roles">
          {PERSONAL.role.join(" · ")}
        </p>
        <p className="about-bio">{PERSONAL.bio}</p>
        <div className="about-links">
          <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer" className="about-link">
            <span>⌥</span> GitHub
          </a>
          <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer" className="about-link">
            <span>in</span> LinkedIn
          </a>
          <a href={PERSONAL.leetcode} target="_blank" rel="noopener noreferrer" className="about-link">
            <span>⚔</span> LeetCode
          </a>
          <a href={`mailto:${PERSONAL.email}`} className="about-link">
            <span>@</span> Email
          </a>
        </div>
      </div>
    </div>
  );
}
