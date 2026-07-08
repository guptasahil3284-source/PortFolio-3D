"use client";

import { useState } from "react";
import { useScene, SCENES } from "@/app/lib/sceneContext";
import { ACHIEVEMENTS } from "@/app/lib/data";
import { playUIClick } from "@/app/lib/audio";

function AchievementCard({ achievement, index, isSelected, onClick }) {
  const isSalesforce = !!achievement.trailhead;

  return (
    <div
      className={`ach-card ${isSelected ? "selected" : ""} ${isSalesforce ? "salesforce" : ""}`}
      style={{ "--ach-color": achievement.color, animationDelay: `${index * 0.07}s` }}
      onClick={() => { playUIClick(); onClick(achievement); }}
    >
      {/* Top accent line */}
      <div className="ach-card-topbar" style={{ background: achievement.color }} />

      {/* Salesforce badge indicator */}
      {isSalesforce && (
        <div className="ach-card-sf-badge" style={{ color: achievement.color, borderColor: `${achievement.color}50` }}>
          ⚡ SF Badge
        </div>
      )}

      {/* Icon */}
      <div className="ach-card-icon" style={{ filter: `drop-shadow(0 0 10px ${achievement.color})` }}>
        {achievement.icon}
      </div>

      {/* Title */}
      <h4 className="ach-card-title" style={{ color: achievement.color }}>{achievement.title}</h4>

      {/* Value */}
      <div className="ach-card-value">{achievement.value}</div>

      {/* Label */}
      <div className="ach-card-label">{achievement.label}</div>

      {/* Glow overlay */}
      <div className="ach-card-glow" style={{ background: `radial-gradient(ellipse at 50% 100%, ${achievement.color}18, transparent 70%)` }} />
    </div>
  );
}

function AchievementDetail({ achievement }) {
  if (!achievement) {
    return (
      <div className="ach-detail-empty">
        <span>← Select an achievement</span>
      </div>
    );
  }

  const isSalesforce = !!achievement.trailhead;

  return (
    <div className="ach-detail" key={achievement.id} style={{ "--ach-color": achievement.color }}>
      {/* Background glow */}
      <div className="ach-detail-bg-glow" style={{ background: `radial-gradient(ellipse at 30% 30%, ${achievement.color}15, transparent 60%)` }} />

      {/* Icon large */}
      <div className="ach-detail-icon-wrap">
        <span className="ach-detail-icon-big" style={{ filter: `drop-shadow(0 0 20px ${achievement.color})` }}>
          {achievement.icon}
        </span>
        <div className="ach-detail-icon-ring" style={{ borderColor: `${achievement.color}40`, boxShadow: `0 0 30px ${achievement.color}20` }} />
      </div>

      {/* Title + category */}
      <div className="ach-detail-head">
        <h3 className="ach-detail-title" style={{ color: achievement.color }}>{achievement.title}</h3>
        {isSalesforce && (
          <span className="ach-detail-sf-tag" style={{ background: `${achievement.color}18`, color: achievement.color, borderColor: `${achievement.color}40` }}>
            Salesforce Badge
          </span>
        )}
      </div>

      {/* Value highlight */}
      <div className="ach-detail-value-block" style={{ borderColor: `${achievement.color}30` }}>
        <span className="ach-detail-value-big" style={{ color: achievement.color }}>{achievement.value}</span>
        <span className="ach-detail-value-label">{achievement.label}</span>
      </div>

      {/* Detail description */}
      <p className="ach-detail-desc">{achievement.detail}</p>

      {/* Trailhead link */}
      {isSalesforce && (
        <a
          href={achievement.trailhead}
          target="_blank"
          rel="noopener noreferrer"
          className="ach-detail-trailhead"
          style={{
            background: `linear-gradient(135deg, ${achievement.color}20, ${achievement.color}08)`,
            borderColor: `${achievement.color}50`,
            color: achievement.color,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z"/>
          </svg>
          View on Trailhead
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
            <path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
          </svg>
        </a>
      )}
    </div>
  );
}

export default function AchievementsShowcase() {
  const { currentScene } = useScene();
  const visible = currentScene === SCENES.ACHIEVEMENTS;
  const [selected, setSelected] = useState(ACHIEVEMENTS[0]);

  return (
    <div className={`ach-showcase ${visible ? "visible" : ""}`}>

      {/* Header */}
      <div className="ach-header">
        <span className="ach-header-label">// MILESTONES</span>
        <h2 className="ach-header-title">Achievements</h2>
        <p className="ach-header-sub">Click any card to explore details</p>
      </div>

      {/* Body */}
      <div className="ach-body">
        {/* Grid */}
        <div className="ach-grid">
          {ACHIEVEMENTS.map((ach, i) => (
            <AchievementCard
              key={ach.id}
              achievement={ach}
              index={i}
              isSelected={selected?.id === ach.id}
              onClick={setSelected}
            />
          ))}
        </div>

        {/* Detail Panel */}
        <AchievementDetail achievement={selected} />
      </div>
    </div>
  );
}
