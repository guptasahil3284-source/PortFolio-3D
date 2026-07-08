"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function SkullOpen({ visible }) {
  const topRef = useRef();
  const bottomRef = useRef();
  const glowRef = useRef();
  const progressRef = useRef(0);

  useFrame((state, delta) => {
    if (!topRef.current) return;
    const target = visible ? 1 : 0;
    progressRef.current = THREE.MathUtils.lerp(progressRef.current, target, delta * 0.6);
    const p = progressRef.current;

    // Skull halves separate
    if (topRef.current) topRef.current.position.y = p * 3;
    if (bottomRef.current) bottomRef.current.position.y = -p * 2;
    if (glowRef.current) {
      glowRef.current.material.opacity = p * 0.6;
      glowRef.current.scale.setScalar(1 + p * 2);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Top skull half */}
      <mesh ref={topRef} position={[0, 0.8, 0]}>
        <sphereGeometry args={[1.5, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial
          color="#0d0d1a"
          wireframe
          transparent
          opacity={0.6}
          emissive="#00E5FF"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Bottom skull half */}
      <mesh ref={bottomRef} position={[0, -0.2, 0]}>
        <sphereGeometry args={[1.5, 32, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5]} />
        <meshStandardMaterial
          color="#0d0d1a"
          wireframe
          transparent
          opacity={0.6}
          emissive="#7B61FF"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Blue glow from inside */}
      <mesh ref={glowRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={3}
          transparent
          opacity={0}
        />
      </mesh>
    </group>
  );
}
