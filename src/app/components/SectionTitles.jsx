"use client";

import { useScene, SCENES } from "@/app/lib/sceneContext";

const SECTION_LABELS = {
  [SCENES.SKILLS]: { label: "// SKILLS", title: "Skills Galaxy" },
  [SCENES.DSA]: { label: "// DSA CORE", title: "Problem Solver" },
  [SCENES.SALESFORCE]: { label: "// SALESFORCE", title: "Cloud Platform" },
  [SCENES.PROJECTS]: { label: "// PROJECTS", title: "Project Universe" },
  [SCENES.TIMELINE]: { label: "// TIMELINE", title: "The Journey" },
  [SCENES.ACHIEVEMENTS]: { label: "// ACHIEVEMENTS", title: "Hall of Fame" },
  [SCENES.RESUME]: { label: "// RESUME", title: "Classified Archive" },
};

export default function SectionTitles() {
  const { currentScene } = useScene();
  const config = SECTION_LABELS[currentScene];

  // Show title only for 2s after scene change (handled via CSS transition)
  const visible = !!config && ![SCENES.PROJECTS, SCENES.SKILLS, SCENES.ACHIEVEMENTS, SCENES.TIMELINE].includes(currentScene);

  return (
    <div className={`section-title-overlay ${visible ? "visible" : ""}`}>
      {config && (
        <>
          <p className="section-label">{config.label}</p>
          <h2 className="section-title">{config.title}</h2>
        </>
      )}
    </div>
  );
}
