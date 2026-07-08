"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { AdaptiveDpr } from "@react-three/drei";

import ParticleField from "./ParticleField";
import FaceReveal from "./FaceReveal";
import NeuralNetwork from "./NeuralNetwork";
import SkullOpen from "./SkullOpen";
import SkillsGalaxy from "./SkillsGalaxy";
import DSACore from "./DSACore";
import SalesforceCloud from "./SalesforceCloud";
import ProjectUniverse from "./ProjectUniverse";
import TimelinePortals from "./TimelinePortals";
import AchievementTrophies from "./AchievementTrophies";
import CameraController from "./CameraController";
import SpaceBackground from "./SpaceBackground";
import { useScene, SCENES } from "@/app/lib/sceneContext";

function SceneContent() {
  const { currentScene } = useScene();
  const show = (s) => currentScene >= s;

  return (
    <>
      <AdaptiveDpr pixelated />
      <CameraController />

      {/* Lighting */}
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 10]} intensity={0.6} color="#00E5FF" />
      <pointLight position={[-10, 5, 0]} intensity={0.4} color="#7B61FF" />
      <pointLight position={[10, -5, 0]} intensity={0.3} color="#9F5CFF" />

      {/* Space stars — always visible */}
      <SpaceBackground />

      {/* Scene 3: Particle Space */}
      <ParticleField visible={show(SCENES.PARTICLES)} />

      {/* Scene 4–5: Face Reveal */}
      <FaceReveal visible={show(SCENES.FACE) && currentScene <= SCENES.NEURAL} />

      {/* Scene 6: Skull open */}
      <SkullOpen visible={currentScene === SCENES.NEURAL - 1} />

      {/* Scene 7: Neural Network Universe */}
      <NeuralNetwork visible={show(SCENES.NEURAL)} />

      {/* Scene 9: Skills Galaxy */}
      <SkillsGalaxy visible={currentScene === SCENES.SKILLS} />

      {/* Scene 10: DSA Core */}
      <DSACore visible={currentScene === SCENES.DSA} />

      {/* Scene 11: Salesforce Cloud */}
      <SalesforceCloud visible={currentScene === SCENES.SALESFORCE} />

      {/* Scene 12: Project Universe */}
      <ProjectUniverse visible={currentScene === SCENES.PROJECTS} />

      {/* Scene 13: Timeline Portals */}
      <TimelinePortals visible={currentScene === SCENES.TIMELINE} />

      {/* Scene 14: Achievement Trophies */}
      <AchievementTrophies visible={currentScene === SCENES.ACHIEVEMENTS} />
    </>
  );
}

export default function MainCanvas() {
  return (
    <Canvas
      shadows={false}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 12], fov: 60 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        failIfMajorPerformanceCaveat: false,
      }}
      style={{ background: "#050505" }}
    >
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  );
}
