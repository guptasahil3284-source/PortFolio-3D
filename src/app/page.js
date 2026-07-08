"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

import { SceneProvider } from "@/app/lib/sceneContext";
import SceneBlack from "@/app/components/scenes/SceneBlack";
import SceneBoot from "@/app/components/scenes/SceneBoot";
import ContactTerminal from "@/app/components/scenes/ContactTerminal";
import EndingScene from "@/app/components/scenes/EndingScene";

import AboutOverlay from "@/app/components/overlays/AboutOverlay";
import SkillsShowcase from "@/app/components/overlays/SkillsShowcase";
import ProjectsShowcase from "@/app/components/overlays/ProjectsShowcase";
import AchievementsShowcase from "@/app/components/overlays/AchievementsShowcase";
import DSAShowcase from "@/app/components/overlays/DSAShowcase";
import SalesforceShowcase from "@/app/components/overlays/SalesforceShowcase";
import SkillDetailPanel from "@/app/components/overlays/SkillDetailPanel";
import ProjectPanel from "@/app/components/overlays/ProjectPanel";
import TimelineOverlay from "@/app/components/overlays/TimelineOverlay";
import AchievementPopup from "@/app/components/overlays/AchievementPopup";
import ResumeOverlay from "@/app/components/overlays/ResumeOverlay";

import NavUI from "@/app/components/NavUI";
import SectionTitles from "@/app/components/SectionTitles";
import ScrollController from "@/app/components/ScrollController";
import EasterEggs from "@/app/components/EasterEggs";
import CustomCursor from "@/app/components/CustomCursor";
import SocialSidebar from "@/app/components/SocialSidebar";

// Lazy-load Three.js canvas (client-only, no SSR)
const MainCanvas = dynamic(() => import("@/three/Scene/MainCanvas"), {
  ssr: false,
  loading: () => (
    <div className="three-loader">
      <div className="three-loader-ring" />
      <p className="three-loader-text">LOADING NEURAL INTERFACE...</p>
    </div>
  ),
});

function PortfolioApp() {
  const [phase, setPhase] = useState("black"); // black → boot → experience
  const [showNav, setShowNav] = useState(false);
  const [showCanvas, setShowCanvas] = useState(false);

  const handleBlackDone = () => setPhase("boot");
  const handleBootDone = () => {
    setShowCanvas(true);
    setPhase("experience");
    setTimeout(() => setShowNav(true), 1500);
  };

  // No early preload — canvas only created once after boot

  return (
    <div className="app-wrapper">
      {/* ── Custom cursor (always active) ── */}
      <CustomCursor />

      {/* ── Three.js Canvas (fixed, always rendered) ── */}
      <div className={`three-canvas-wrapper ${showCanvas && phase === "experience" ? "visible" : ""}`}>
        {showCanvas && <MainCanvas />}
      </div>

      {/* ── Scene 1: Black screen ── */}
      {phase === "black" && <SceneBlack onDone={handleBlackDone} />}

      {/* ── Scene 2: Boot sequence ── */}
      {phase === "boot" && <SceneBoot onDone={handleBootDone} />}

      {/* ── Scene 3+: Everything else ── */}
      {phase === "experience" && (
        <>
          {/* Scroll controller (scene navigation) */}
          <ScrollController onStarted={() => {}} />

          {/* Navigation UI */}
          <NavUI showNav={showNav} />

          {/* Section title labels */}
          <SectionTitles />

          {/* About Me panel */}
          <AboutOverlay />

          {/* Skills showcase overlay */}
          <SkillsShowcase />

          {/* Projects showcase overlay */}
          <ProjectsShowcase />

          {/* Achievements showcase overlay */}
          <AchievementsShowcase />

          {/* DSA / Problem Solver overlay */}
          <DSAShowcase />

          {/* Salesforce showcase overlay */}
          <SalesforceShowcase />

          {/* Skills detail popup (3D hex click) */}
          <SkillDetailPanel />

          {/* Project detail panel (3D planet click) */}
          <ProjectPanel />

          {/* Timeline milestone overlay */}
          <TimelineOverlay />

          {/* Achievement popup (legacy 3D click) */}
          <AchievementPopup />

          {/* Resume overlay */}
          <ResumeOverlay />

          {/* Contact terminal */}
          <ContactTerminal />

          {/* Ending/Mission Control */}
          <EndingScene />

          {/* Social sidebar (always visible) */}
          <SocialSidebar />

          {/* Easter eggs (always listening) */}
          <EasterEggs />
        </>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <SceneProvider>
      <PortfolioApp />
    </SceneProvider>
  );
}