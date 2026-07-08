"use client";

import { useState } from "react";
import { useScene, SCENES } from "@/app/lib/sceneContext";
import { SALESFORCE_MODULES } from "@/app/lib/data";
import { playUIClick } from "@/app/lib/audio";

const CERTS = [
  { name: "Salesforce Certified Administrator", abbr: "SCA", color: "#00A1E0", icon: "🛡️" },
  { name: "Agentblazer Innovator 2026",          abbr: "ABI", color: "#6C43FF", icon: "🤖" },
  { name: "Agentblazer Champion 2026",           abbr: "ABC", color: "#FF6F3C", icon: "🏅" },
  { name: "Trailhead Ranger",                   abbr: "THR", color: "#1DB954", icon: "🦅" },
];

export default function SalesforceShowcase() {
  const { currentScene } = useScene();
  const visible = currentScene === SCENES.SALESFORCE;
  const [activeModule, setActiveModule] = useState(SALESFORCE_MODULES[0]);

  return (
    <div className={`sf-showcase ${visible ? "visible" : ""}`}>

      {/* Header */}
      <div className="sf-header">
        <div>
          <span className="sf-label">// CLOUD PLATFORM</span>
          <h2 className="sf-title">Salesforce Expertise</h2>
        </div>
        {/* Trailhead profile badge */}
        <a
          href="https://www.salesforce.com/trailblazer/xuh7rn00qefa35eyeb"
          target="_blank"
          rel="noopener noreferrer"
          className="sf-trailhead-badge"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#00A1E0">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z"/>
          </svg>
          <span>My Trailhead Profile</span>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.5 }}>
            <path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
          </svg>
        </a>
      </div>

      <div className="sf-body">

        {/* Left: Modules grid */}
        <div className="sf-modules-panel">
          <p className="sf-modules-heading">Platform Modules</p>
          <div className="sf-modules-grid">
            {SALESFORCE_MODULES.map((mod, i) => (
              <div
                key={mod.name}
                className={`sf-module-card ${activeModule?.name === mod.name ? "active" : ""}`}
                style={{ "--mod-color": mod.color, animationDelay: `${i * 0.06}s` }}
                onClick={() => { playUIClick(); setActiveModule(mod); }}
              >
                <span className="sf-mod-icon" style={{ filter: `drop-shadow(0 0 8px ${mod.color})` }}>{mod.icon}</span>
                <span className="sf-mod-name">{mod.name}</span>
                <p className="sf-mod-desc">{mod.desc}</p>
                <div className="sf-mod-glow" style={{ background: `${mod.color}12` }} />
                <div className="sf-mod-active-bar" style={{ background: mod.color }} />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Certs + detail */}
        <div className="sf-right-panel">

          {/* Active module detail */}
          {activeModule && (
            <div className="sf-module-detail" key={activeModule.name} style={{ "--mod-color": activeModule.color }}>
              <div className="sf-detail-icon-wrap">
                <span className="sf-detail-icon-big" style={{ filter: `drop-shadow(0 0 20px ${activeModule.color})` }}>
                  {activeModule.icon}
                </span>
                <div className="sf-detail-ring" style={{ borderColor: `${activeModule.color}40` }} />
              </div>
              <h3 className="sf-detail-name" style={{ color: activeModule.color }}>{activeModule.name}</h3>
              <p className="sf-detail-desc">{activeModule.desc}</p>
            </div>
          )}

          {/* Certifications */}
          <div className="sf-certs-section">
            <p className="sf-certs-heading">Certifications & Badges</p>
            <div className="sf-certs-list">
              {CERTS.map(cert => (
                <div key={cert.abbr} className="sf-cert-row" style={{ "--cert-color": cert.color }}>
                  <div className="sf-cert-abbr" style={{ background: `${cert.color}18`, borderColor: `${cert.color}40`, color: cert.color }}>
                    {cert.icon}
                  </div>
                  <div className="sf-cert-info">
                    <span className="sf-cert-name">{cert.name}</span>
                    <div className="sf-cert-bar-track">
                      <div className="sf-cert-bar-fill" style={{ background: cert.color, boxShadow: `0 0 8px ${cert.color}60` }} />
                    </div>
                  </div>
                  <div className="sf-cert-check" style={{ color: cert.color }}>✓</div>
                </div>
              ))}
            </div>

            {/* Trailhead CTA */}
            <a
              href="https://www.salesforce.com/trailblazer/xuh7rn00qefa35eyeb"
              target="_blank"
              rel="noopener noreferrer"
              className="sf-trailhead-cta"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z"/>
              </svg>
              View Full Trailhead Profile
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
