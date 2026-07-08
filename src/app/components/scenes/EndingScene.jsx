"use client";

import { useScene, SCENES } from "@/app/lib/sceneContext";
import { PERSONAL } from "@/app/lib/data";

const CHECKS = [
  "Frontend Development",
  "React & Next.js",
  "Salesforce Platform",
  "DSA & Problem Solving",
  "Backend Development",
  "Team Collaboration",
];

export default function EndingScene() {
  const { currentScene } = useScene();
  const visible = currentScene === SCENES.ENDING;

  return (
    <div className={`scene-ending ${visible ? "visible" : ""}`}>
      <div className="mission-control">
        <p className="mission-complete">◈ CANDIDATE ANALYSIS COMPLETE ◈</p>
        <h1 className="mission-title">MISSION<br />COMPLETE</h1>
        <p className="mission-subtitle">// {PERSONAL.name} — Status Report</p>

        <div className="mission-checklist">
          {CHECKS.map((check, i) => (
            <div
              key={check}
              className="mission-check-item"
              style={{ animationDelay: `${1.3 + i * 0.15}s` }}
            >
              <span className="check">✔</span>
              <span>{check}</span>
            </div>
          ))}
        </div>

        <div className="mission-status">
          STATUS: READY TO BUILD THE FUTURE
        </div>

        <div className="mission-actions">
          <a
            href={PERSONAL.resumeUrl}
            download
            className="mission-btn primary"
          >
            ⬇ DOWNLOAD RESUME
          </a>
          <a
            href={`mailto:${PERSONAL.email}`}
            className="mission-btn secondary"
          >
            ⚡ CONNECT
          </a>
          <a
            href={PERSONAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mission-btn secondary"
          >
            ⌥ GITHUB
          </a>
          <a
            href={PERSONAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mission-btn secondary"
          >
            in LINKEDIN
          </a>
          <a
            href={PERSONAL.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="mission-btn secondary"
          >
            ⚔ LEETCODE
          </a>
        </div>

        {/* Shooting star */}
        <div style={{
          position: "fixed",
          top: "20%",
          left: "-5%",
          width: "200px",
          height: "2px",
          background: "linear-gradient(90deg, transparent, #00E5FF, transparent)",
          animation: visible ? "shootingStar 3s ease-in-out 3s infinite" : "none",
          pointerEvents: "none",
        }} />

        <style>{`
          @keyframes shootingStar {
            0% { transform: translate(-100px, 0) rotate(-15deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translate(120vw, 20vh) rotate(-15deg); opacity: 0; }
          }
        `}</style>
      </div>
    </div>
  );
}
