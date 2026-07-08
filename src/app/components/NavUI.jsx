"use client";

import { useScene, SCENES } from "@/app/lib/sceneContext";
import { setMuted, playUIClick } from "@/app/lib/audio";

const SCENE_NAMES = {
  [SCENES.PARTICLES]: "Entering...",
  [SCENES.FACE]: "Face Reveal",
  [SCENES.NEURAL]: "Neural Network",
  [SCENES.ABOUT]: "About Me",
  [SCENES.SKILLS]: "Skills Galaxy",
  [SCENES.DSA]: "DSA Core",
  [SCENES.SALESFORCE]: "Salesforce Cloud",
  [SCENES.PROJECTS]: "Project Universe",
  [SCENES.TIMELINE]: "Timeline",
  [SCENES.ACHIEVEMENTS]: "Achievements",
  [SCENES.RESUME]: "Resume",
  [SCENES.CONTACT]: "Contact",
  [SCENES.ENDING]: "Mission Complete",
};

const SCENE_ORDER = [
  SCENES.PARTICLES, SCENES.FACE, SCENES.NEURAL, SCENES.ABOUT,
  SCENES.SKILLS, SCENES.DSA, SCENES.SALESFORCE, SCENES.PROJECTS,
  SCENES.TIMELINE, SCENES.ACHIEVEMENTS, SCENES.RESUME, SCENES.CONTACT, SCENES.ENDING,
];

export default function NavUI({ showNav }) {
  const { currentScene, isMuted, toggleMute, goToScene } = useScene();

  const handleMute = () => {
    const next = !isMuted;
    toggleMute();
    setMuted(next);
    playUIClick();
  };

  if (!showNav) return null;

  const dotIndex = SCENE_ORDER.indexOf(currentScene);

  return (
    <div className="ui-overlay">
      {/* Left: Scene label */}
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.7rem",
        color: "var(--primary)",
        letterSpacing: "2px",
        textTransform: "uppercase",
        opacity: 0.7,
      }}>
        {SCENE_NAMES[currentScene] || ""}
      </div>

      {/* Center: Progress dots */}
      <div className="progress-dots">
        {SCENE_ORDER.map((scene, i) => (
          <button
            key={scene}
            className={`progress-dot ${i === dotIndex ? "active" : ""}`}
            onClick={() => { playUIClick(); goToScene(scene); }}
            title={SCENE_NAMES[scene]}
            style={{ cursor: "pointer", border: "none", background: "none", padding: "2px" }}
          />
        ))}
      </div>

      {/* Right: Mute button */}
      <button className="mute-btn" onClick={handleMute} title={isMuted ? "Unmute" : "Mute"}>
        {isMuted ? "🔇" : "🔊"}
      </button>
    </div>
  );
}
