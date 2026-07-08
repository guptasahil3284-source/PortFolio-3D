"use client";

import { useEffect, useRef, useState } from "react";
import { useScene, SCENES } from "@/app/lib/sceneContext";
import { playUIClick, startAmbient } from "@/app/lib/audio";
import { TIMELINE } from "@/app/lib/data";

const SCENE_SEQUENCE = [
  SCENES.PARTICLES,
  SCENES.FACE,
  SCENES.NEURAL,
  SCENES.ABOUT,
  SCENES.SKILLS,
  SCENES.DSA,
  SCENES.SALESFORCE,
  SCENES.PROJECTS,
  SCENES.TIMELINE,
  SCENES.ACHIEVEMENTS,
  SCENES.RESUME,
  SCENES.CONTACT,
  SCENES.ENDING,
];

// Minimum time between scene changes
const SCENE_COOLDOWN = 800;

export default function ScrollController({ onStarted }) {
  const { goToScene, currentScene, setActiveTimelineIndex } = useScene();
  const lastSceneChange = useRef(Date.now());
  const sceneIndexRef = useRef(0);
  const touchStartY = useRef(0);

  const changeScene = (delta) => {
    const now = Date.now();
    if (now - lastSceneChange.current < SCENE_COOLDOWN) return;
    lastSceneChange.current = now;

    const newIndex = Math.max(0, Math.min(SCENE_SEQUENCE.length - 1, sceneIndexRef.current + delta));
    if (newIndex !== sceneIndexRef.current) {
      sceneIndexRef.current = newIndex;
      const scene = SCENE_SEQUENCE[newIndex];
      goToScene(scene);
      playUIClick();
      onStarted();

      // Start ambient music when entering particle scene
      if (scene === SCENES.PARTICLES) startAmbient();

      // Update timeline index when in timeline scene
      if (scene === SCENES.TIMELINE) setActiveTimelineIndex(0);
    }
  };

  useEffect(() => {
    // Update scene index ref when currentScene changes externally (nav dots)
    const idx = SCENE_SEQUENCE.indexOf(currentScene);
    if (idx !== -1) sceneIndexRef.current = idx;
  }, [currentScene]);

  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 20) return;
      changeScene(e.deltaY > 0 ? 1 : -1);
    };

    const handleKey = (e) => {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        changeScene(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        changeScene(-1);
      }
    };

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      const dy = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(dy) > 40) changeScene(dy > 0 ? 1 : -1);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKey);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [goToScene, setActiveTimelineIndex]);

  // Auto-advance timeline
  useEffect(() => {
    if (currentScene !== SCENES.TIMELINE) return;
    let idx = 0;
    const timer = setInterval(() => {
      idx = (idx + 1) % TIMELINE.length;
      setActiveTimelineIndex(idx);
    }, 2500);
    return () => clearInterval(timer);
  }, [currentScene, setActiveTimelineIndex]);

  return null;
}
