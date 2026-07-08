"use client";

import Lighting from "./Lighting";
import CameraRig from "./CameraRig";
import ParticleField from "./Particles/ParticleField";

export default function Scene() {
  return (
    <>
      <color attach="background" args={["#050505"]} />

      <fog attach="fog" args={["#050505", 8, 25]} />

      <Lighting />

      <ParticleField />

      <CameraRig />
    </>
  );
}