"use client";

import { useScene, SCENES } from "@/app/lib/sceneContext";
import { PERSONAL } from "@/app/lib/data";
import { playUIClick } from "@/app/lib/audio";

export default function ResumeOverlay() {
  const { currentScene, showResumeOverlay, setShowResumeOverlay } = useScene();
  const visible = currentScene === SCENES.RESUME || showResumeOverlay;

  const handleClose = () => {
    playUIClick();
    setShowResumeOverlay(false);
  };

  return (
    <div className={`resume-overlay ${visible ? "visible" : ""}`}>
      <div className="resume-card">
        <div className="resume-icon">📋</div>
        <p className="resume-label">// CLASSIFIED ARCHIVE</p>
        <h2 className="resume-title">Resume</h2>
        <p className="resume-classified" style={{ fontFamily: "var(--font-mono)", color: "var(--secondary)", marginBottom: "2rem" }}>
          Retrieving classified candidate data...
        </p>

        <div style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          color: "var(--primary)",
          marginBottom: "2rem",
          padding: "0.75rem",
          border: "1px solid rgba(0,229,255,0.15)",
          borderRadius: "8px",
          textAlign: "left",
        }}>
          <div>candidate: {PERSONAL.name}</div>
          <div>role: Software Engineer</div>
          <div>clearance: DEVELOPER</div>
          <div>status: <span style={{ color: "var(--success)" }}>READY FOR HIRE</span></div>
        </div>

        <a
          href={PERSONAL.resumeUrl}
          download="Sahil_Gupta_Resume.pdf"
          className="resume-download-btn"
          onClick={() => playUIClick()}
        >
          ⬇ RETRIEVE DATA
        </a>

        <button className="resume-close" onClick={handleClose}>
          [ close archive ]
        </button>
      </div>
    </div>
  );
}
