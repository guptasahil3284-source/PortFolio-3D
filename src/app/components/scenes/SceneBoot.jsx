"use client";

import { useEffect, useState, useRef } from "react";
import { playBootBeep, playAccessGranted } from "@/app/lib/audio";

const BOOT_LINES = [
  { text: "SAHIL OS v2.0 — NEURAL INTERFACE READY", type: "title" },
  { text: "Initializing Neural Interface...", ok: true },
  { text: "Checking Memory Banks...", ok: true },
  { text: "Loading React Engine [v19.0]...", ok: true },
  { text: "Loading Salesforce Engine [Apex v62]...", ok: true },
  { text: "Loading DSA Engine [C++ STL]...", ok: true },
  { text: "Loading AI Module [Gemini]...", ok: true },
  { text: "Mounting Projects...", ok: true },
  { text: "Scanning Neural Pathways...", ok: true },
  { text: "Authenticating Identity...", ok: true },
  { text: "ACCESS GRANTED — WELCOME TO MY MIND", type: "granted" },
];

export default function SceneBoot({ onDone }) {
  const [hidden, setHidden] = useState(false);
  const [visibleLines, setVisibleLines] = useState([]);
  const [progress, setProgress] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    let lineIndex = 0;
    const totalLines = BOOT_LINES.length;

    const showNextLine = () => {
      if (lineIndex >= totalLines) {
        // All done — play access granted and transition
        playAccessGranted();
        setTimeout(() => {
          setHidden(true);
          setTimeout(onDone, 1500);
        }, 1200);
        return;
      }

      const delay = lineIndex === 0 ? 100 : lineIndex === totalLines - 1 ? 400 : 200 + Math.random() * 200;

      timerRef.current = setTimeout(() => {
        playBootBeep();
        setVisibleLines((prev) => [...prev, BOOT_LINES[lineIndex]]);
        setProgress(Math.round(((lineIndex + 1) / totalLines) * 100));
        lineIndex++;
        showNextLine();
      }, delay);
    };

    showNextLine();

    return () => clearTimeout(timerRef.current);
  }, [onDone]);

  return (
    <>
      {/* CRT scanline effect */}
      <div className="scanline-overlay" />

      <div className={`scene-boot ${hidden ? "hidden" : ""}`}>
        <div className="boot-container">
          <h1 className="boot-title">SAHIL.EXE</h1>

          <div className="boot-lines">
            {visibleLines.map((line, i) => {
              if (!line) return null;
              return (
                <div key={i} className="boot-line" style={{ animationDelay: "0s" }}>
                  {line.type === "title" && (
                    <span className="label">&gt;&gt;&gt; {line.text}</span>
                  )}
                  {line.type === "granted" && (
                    <span className="granted">&gt; {line.text}</span>
                  )}
                  {!line.type && (
                    <>
                      <span style={{ color: "rgba(255,255,255,0.4)" }}>&gt;</span>
                      <span>{line.text}</span>
                      {line.ok && <span className="ok">[ OK ]</span>}
                    </>
                  )}
                </div>
              );
            })}
            {visibleLines.length < BOOT_LINES.length && (
              <span className="boot-cursor">_</span>
            )}
          </div>

          <div className="boot-progress-wrapper">
            <div
              className="boot-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="boot-progress-text mono">{progress}%</span>
        </div>
      </div>
    </>
  );
}
