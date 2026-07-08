"use client";

import { useScene } from "@/app/lib/sceneContext";

// Trailhead logo SVG inline
function TrailheadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z"/>
    </svg>
  );
}

// Badge icon for Agentblazer / Trailhead badges
function BadgeIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={color} style={{ flexShrink: 0 }}>
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4l5 2.18V11c0 3.5-2.33 6.79-5 7.93C9.33 17.79 7 14.5 7 11V7.18L12 5z"/>
    </svg>
  );
}

export default function AchievementPopup() {
  const { selectedAchievement, setSelectedAchievement, currentScene } = useScene();
  const visible = !!selectedAchievement && currentScene === 11;

  const isSalesforce = selectedAchievement?.trailhead;
  const accentColor = selectedAchievement?.color || "var(--primary)";

  return (
    <div
      className={`achievement-popup ${visible ? "visible" : ""}`}
      style={isSalesforce ? { borderColor: `${accentColor}50`, boxShadow: `0 0 30px ${accentColor}25, 0 20px 60px rgba(0,0,0,0.7)` } : {}}
    >
      {selectedAchievement && (
        <>
          {/* Close button */}
          <button
            onClick={() => setSelectedAchievement(null)}
            style={{
              position: "absolute", top: "0.75rem", right: "0.75rem",
              color: "var(--gray)", cursor: "pointer", background: "none",
              border: "none", fontSize: "1rem", lineHeight: 1,
            }}
          >
            ✕
          </button>

          {/* Icon with glow for Salesforce badges */}
          <div
            className="achievement-popup-icon"
            style={isSalesforce ? { filter: `drop-shadow(0 0 12px ${accentColor})` } : {}}
          >
            {selectedAchievement.icon}
          </div>

          {/* Badge label for Salesforce achievements */}
          {isSalesforce && (
            <div className="achievement-popup-badge-label" style={{ color: accentColor }}>
              <BadgeIcon color={accentColor} />
              <span>Salesforce Badge</span>
            </div>
          )}

          {/* Title */}
          <div
            className="achievement-popup-title"
            style={isSalesforce ? { color: accentColor } : {}}
          >
            {selectedAchievement.title}
          </div>

          {/* Value + label row */}
          <div className="achievement-popup-value-row">
            <span className="achievement-popup-value">{selectedAchievement.value}</span>
            <span className="achievement-popup-label-badge" style={{ background: `${accentColor}20`, color: accentColor, borderColor: `${accentColor}40` }}>
              {selectedAchievement.label}
            </span>
          </div>

          {/* Detail text */}
          <div className="achievement-popup-detail">{selectedAchievement.detail}</div>

          {/* Trailhead profile link — only for Salesforce achievements */}
          {isSalesforce && (
            <a
              href={selectedAchievement.trailhead}
              target="_blank"
              rel="noopener noreferrer"
              className="achievement-popup-trailhead-btn"
              style={{
                background: `linear-gradient(135deg, ${accentColor}22, ${accentColor}10)`,
                borderColor: `${accentColor}50`,
                color: accentColor,
              }}
            >
              <TrailheadIcon />
              View on Trailhead
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
                <path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
              </svg>
            </a>
          )}
        </>
      )}
    </div>
  );
}
