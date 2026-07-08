"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import Scene from "./Scene";

export default function Experience() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{
        position: [0, 0, 8],
        fov: 45,
      }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}