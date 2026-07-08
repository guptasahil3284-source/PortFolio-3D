"use client";

import { createContext, useContext, useState, useCallback } from "react";

const SceneContext = createContext(null);

export const SCENES = {
  BLACK: 0,
  BOOT: 1,
  PARTICLES: 2,
  FACE: 3,
  NEURAL: 4,
  ABOUT: 5,
  SKILLS: 6,
  DSA: 7,
  SALESFORCE: 8,
  PROJECTS: 9,
  TIMELINE: 10,
  ACHIEVEMENTS: 11,
  RESUME: 12,
  CONTACT: 13,
  ENDING: 14,
};

export function SceneProvider({ children }) {
  const [currentScene, setCurrentScene] = useState(SCENES.BLACK);
  const [isMuted, setIsMuted] = useState(false);
  const [showResumeOverlay, setShowResumeOverlay] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedAchievement, setSelectedAchievement] = useState(null);
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(0);
  const [hackerMode, setHackerMode] = useState(false);
  const [devMode, setDevMode] = useState(false);

  const goToScene = useCallback((scene) => {
    setCurrentScene(scene);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  return (
    <SceneContext.Provider
      value={{
        currentScene,
        setCurrentScene,
        goToScene,
        isMuted,
        toggleMute,
        showResumeOverlay,
        setShowResumeOverlay,
        selectedProject,
        setSelectedProject,
        selectedSkill,
        setSelectedSkill,
        selectedAchievement,
        setSelectedAchievement,
        activeTimelineIndex,
        setActiveTimelineIndex,
        hackerMode,
        setHackerMode,
        devMode,
        setDevMode,
      }}
    >
      {children}
    </SceneContext.Provider>
  );
}

export function useScene() {
  const ctx = useContext(SceneContext);
  if (!ctx) throw new Error("useScene must be used within SceneProvider");
  return ctx;
}
