"use client";

import { useEffect, useState } from "react";
import { useScene, SCENES } from "@/app/lib/sceneContext";
import { PERSONAL } from "@/app/lib/data";

// Konami Code: ↑↑↓↓←→←→BA
const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
const HIRE_CMD = "sudo hire sahil";

export default function EasterEggs() {
  const { setHackerMode, setDevMode, hackerMode } = useScene();
  const [keysPressed, setKeysPressed] = useState([]);
  const [termBuffer, setTermBuffer] = useState("");
  const [devClicks, setDevClicks] = useState(0);
  const [overlay, setOverlay] = useState(null);

  // Konami code listener
  useEffect(() => {
    const handler = (e) => {
      setKeysPressed((prev) => {
        const next = [...prev, e.key].slice(-KONAMI.length);
        if (next.join(",") === KONAMI.join(",")) {
          setHackerMode(true);
          setOverlay("hacker");
          document.body.classList.add("hacker-mode");
          setTimeout(() => {
            document.body.classList.remove("hacker-mode");
            setHackerMode(false);
            setOverlay(null);
          }, 8000);
        }
        return next;
      });

      // Track typed characters for "sudo hire sahil"
      if (e.key.length === 1) {
        setTermBuffer((prev) => {
          const next = (prev + e.key).slice(-HIRE_CMD.length);
          if (next === HIRE_CMD) {
            // Trigger resume download
            const a = document.createElement("a");
            a.href = PERSONAL.resumeUrl;
            a.download = "Sahil_Gupta_Resume.pdf";
            a.click();
            setOverlay("hire");
            setTimeout(() => setOverlay(null), 3000);
          }
          return next;
        });
      }

      // Ctrl+Shift+S → secret developer room
      if (e.ctrlKey && e.shiftKey && e.key === "S") {
        e.preventDefault();
        setOverlay("dev");
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setHackerMode]);

  return (
    <>
      {/* Hacker mode overlay */}
      <div className={`easter-egg-overlay ${overlay === "hacker" ? "active" : ""}`}>
        <div className="easter-egg-content" style={{ color: "#00FF41" }}>
          <div className="easter-egg-title" style={{ color: "#00FF41" }}>
            HACKER MODE
          </div>
          <div className="easter-egg-msg" style={{ fontFamily: "var(--font-mono)" }}>
            You found the Konami Code 🎮<br />
            Matrix mode activated for 8 seconds...
          </div>
          <button className="easter-egg-close" onClick={() => setOverlay(null)}>
            [ ESC ] close
          </button>
        </div>
      </div>

      {/* Hire overlay */}
      <div className={`easter-egg-overlay ${overlay === "hire" ? "active" : ""}`} style={{ background: "rgba(0,0,0,0.98)" }}>
        <div className="easter-egg-content">
          <div className="easter-egg-title" style={{ color: "var(--primary)" }}>
            sudo hire sahil
          </div>
          <div className="easter-egg-msg">
            ✅ Access granted.<br />
            Downloading resume... 📄
          </div>
        </div>
      </div>

      {/* Dev room */}
      <div className={`easter-egg-overlay ${overlay === "dev" ? "active" : ""}`}>
        <div className="easter-egg-content" style={{ maxWidth: "600px" }}>
          <div className="easter-egg-title">DEVELOPER MODE</div>
          <div className="easter-egg-msg" style={{ fontFamily: "var(--font-mono)", textAlign: "left", background: "rgba(0,229,255,0.05)", padding: "1.5rem", borderRadius: "8px", border: "1px solid rgba(0,229,255,0.2)" }}>
            <div style={{ color: "var(--success)" }}>// Secret Developer Room</div>
            <br />
            <div>Stack: Next.js + Three.js + GSAP</div>
            <div>Scenes: 17 cinematic scenes</div>
            <div>Particles: 8,000+ per field</div>
            <div>Neural nodes: 80 nodes, 200 connections</div>
            <div>Easter eggs: 4 hidden</div>
            <div>Built with: ☕ + 🧠</div>
            <br />
            <div style={{ color: "var(--primary)" }}>
              &gt; sudo hire sahil → Resume download<br />
              &gt; ↑↑↓↓←→←→BA → Hacker mode<br />
              &gt; Ctrl+Shift+S → This room<br />
            </div>
          </div>
          <button className="easter-egg-close" style={{ marginTop: "1.5rem" }} onClick={() => setOverlay(null)}>
            [ ESC ] close developer room
          </button>
        </div>
      </div>
    </>
  );
}
