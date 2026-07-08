"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import ParticleField from "./Particles/ParticleField";

export default function BackgroundCanvas() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 8],
        fov: 60,
      }}
    >
      <ambientLight intensity={0.3} />

      <ParticleField />

      {/* Temporary - remove later */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
      />
    </Canvas>
  );
}