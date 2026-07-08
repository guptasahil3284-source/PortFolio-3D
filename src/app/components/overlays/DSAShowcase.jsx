"use client";

import { useScene, SCENES } from "@/app/lib/sceneContext";
import { LEETCODE_STATS, PERSONAL } from "@/app/lib/data";

const DIFFICULTY_DATA = [
  { label: "Easy",   count: LEETCODE_STATS.easy,   color: "#1DB954", pct: Math.round((LEETCODE_STATS.easy   / LEETCODE_STATS.solved) * 100) },
  { label: "Medium", count: LEETCODE_STATS.medium, color: "#FFD700", pct: Math.round((LEETCODE_STATS.medium / LEETCODE_STATS.solved) * 100) },
  { label: "Hard",   count: LEETCODE_STATS.hard,   color: "#FF6B6B", pct: Math.round((LEETCODE_STATS.hard   / LEETCODE_STATS.solved) * 100) },
];

const TOPICS = [
  { name: "Arrays & Hashing",    icon: "📦", color: "#00E5FF" },
  { name: "Trees & Graphs",      icon: "🌳", color: "#1DB954" },
  { name: "Dynamic Programming", icon: "🧠", color: "#7B61FF" },
  { name: "Sliding Window",      icon: "🪟", color: "#FFD700" },
  { name: "Binary Search",       icon: "🔍", color: "#FF6B6B" },
  { name: "Linked Lists",        icon: "🔗", color: "#00E5FF" },
  { name: "Heaps & Priority Q",  icon: "⛰️", color: "#9F5CFF" },
  { name: "Backtracking",        icon: "🔄", color: "#FF6F3C" },
];

function CircularProgress({ pct, color, size = 100, stroke = 8, children }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div style={{ position: "relative", width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width={size} height={size} style={{ position: "absolute", transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
        <circle
          cx={size/2} cy={size/2} r={r}
          fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s ease", filter: `drop-shadow(0 0 6px ${color})` }}
        />
      </svg>
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

export default function DSAShowcase() {
  const { currentScene } = useScene();
  const visible = currentScene === SCENES.DSA;

  return (
    <div className={`dsa-showcase ${visible ? "visible" : ""}`}>

      {/* Header */}
      <div className="dsa-header">
        <span className="dsa-label">// PROBLEM SOLVER</span>
        <h2 className="dsa-title">DSA Mastery</h2>
      </div>

      <div className="dsa-body">

        {/* Left: LeetCode Stats */}
        <div className="dsa-stats-panel">

          {/* Big solved count with ring */}
          <div className="dsa-solved-wrap">
            <CircularProgress pct={Math.min((LEETCODE_STATS.solved / 600) * 100, 100)} color="#00E5FF" size={140} stroke={9}>
              <div className="dsa-solved-inner">
                <span className="dsa-solved-num">{LEETCODE_STATS.solved}+</span>
                <span className="dsa-solved-label">Solved</span>
              </div>
            </CircularProgress>
            <div className="dsa-ranking-badge">
              <span>🏆</span>
              <span>{LEETCODE_STATS.ranking}</span>
            </div>
          </div>

          {/* Difficulty breakdown */}
          <div className="dsa-difficulty-list">
            {DIFFICULTY_DATA.map(d => (
              <div key={d.label} className="dsa-diff-row">
                <span className="dsa-diff-label" style={{ color: d.color }}>{d.label}</span>
                <div className="dsa-diff-bar-track">
                  <div
                    className="dsa-diff-bar-fill"
                    style={{
                      width: `${d.pct}%`,
                      background: `linear-gradient(90deg, ${d.color}aa, ${d.color})`,
                      boxShadow: `0 0 10px ${d.color}60`,
                    }}
                  />
                </div>
                <span className="dsa-diff-count" style={{ color: d.color }}>{d.count}</span>
              </div>
            ))}
          </div>

          {/* Streak badge */}
          <div className="dsa-streak-badge">
            <span className="dsa-streak-icon">🔥</span>
            <div>
              <span className="dsa-streak-val">{LEETCODE_STATS.streak}+</span>
              <span className="dsa-streak-sub"> Day Streak</span>
            </div>
          </div>

          {/* LeetCode profile link */}
          <a
            href={PERSONAL.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="dsa-leetcode-link"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFA500">
              <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
            </svg>
            LeetCode Profile
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.5 }}>
              <path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
            </svg>
          </a>
        </div>

        {/* Right: Topics Grid */}
        <div className="dsa-topics-panel">
          <p className="dsa-topics-heading">Core Topics Mastered</p>
          <div className="dsa-topics-grid">
            {TOPICS.map((t, i) => (
              <div
                key={t.name}
                className="dsa-topic-card"
                style={{ "--topic-color": t.color, animationDelay: `${i * 0.06}s` }}
              >
                <span className="dsa-topic-icon" style={{ filter: `drop-shadow(0 0 8px ${t.color})` }}>{t.icon}</span>
                <span className="dsa-topic-name">{t.name}</span>
                <div className="dsa-topic-glow" style={{ background: `${t.color}12` }} />
              </div>
            ))}
          </div>

          {/* Mini stats row */}
          <div className="dsa-mini-stats">
            <div className="dsa-mini-stat">
              <span className="dsa-mini-val" style={{ color: "#9F5CFF" }}>C++</span>
              <span className="dsa-mini-label">Primary Language</span>
            </div>
            <div className="dsa-mini-stat">
              <span className="dsa-mini-val" style={{ color: "#00E5FF" }}>O(n)</span>
              <span className="dsa-mini-label">Time Complexity Focus</span>
            </div>
            <div className="dsa-mini-stat">
              <span className="dsa-mini-val" style={{ color: "#FFD700" }}>Top 15%</span>
              <span className="dsa-mini-label">Global Ranking</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
