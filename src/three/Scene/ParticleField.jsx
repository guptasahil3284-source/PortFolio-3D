"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function ParticleField({ visible }) {
  const ref = useRef();
  const targetOpacity = useRef(0);

  const { positions, sizes, colors } = useMemo(() => {
    const count = 8000;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Sphere distribution
      const r = 5 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = r * Math.cos(phi) - 5;

      sizes[i] = 0.05 + Math.random() * 0.1;

      // Blue/cyan/purple palette
      const t = Math.random();
      colors[i3] = t < 0.5 ? 0 : 0.48;
      colors[i3 + 1] = t < 0.5 ? 0.9 : 0.38;
      colors[i3 + 2] = 1.0;
    }

    return { positions, sizes, colors };
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const target = visible ? 0.8 : 0;
    ref.current.material.opacity = THREE.MathUtils.lerp(
      ref.current.material.opacity,
      target,
      delta * 1.5
    );
    ref.current.rotation.y += delta * 0.05;
    ref.current.rotation.x += delta * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0}
        depthWrite={false}
      />
    </points>
  );
}
