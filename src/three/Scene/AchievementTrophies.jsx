"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ACHIEVEMENTS } from "@/app/lib/data";
import { useScene } from "@/app/lib/sceneContext";
import { playUIClick } from "@/app/lib/audio";

function Trophy({ achievement, index, visible }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { setSelectedAchievement } = useScene();
  const opacityRef = useRef(0);

  const cols = 5;
  const row = Math.floor(index / cols);
  const col = index % cols;
  const position = [(col - (cols - 1) / 2) * 5, (row - 0.5) * -4, -50];

  useFrame((state, delta) => {
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, visible ? 1 : 0, delta * 0.8);
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    // Float + rotate
    groupRef.current.position.y = position[1] + Math.sin(t * 0.5 + index) * 0.3;
    groupRef.current.rotation.y += delta * (hovered ? 2 : 0.5);

    groupRef.current.children.forEach((child) => {
      if (child.material) {
        child.material.opacity = opacityRef.current;
        if (hovered) child.material.emissiveIntensity = 3;
        else child.material.emissiveIntensity = 1;
      }
    });

    const scale = hovered ? 1.3 : 1;
    groupRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), delta * 5);
  });

  const color = achievement.color;

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={() => { playUIClick(); setSelectedAchievement(achievement); }}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = "default"; }}
    >
      {/* Trophy cup base */}
      <mesh position={[0, -0.8, 0]}>
        <cylinderGeometry args={[0.6, 0.8, 0.3, 20]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} metalness={0.9} roughness={0.1} transparent opacity={0} />
      </mesh>

      {/* Trophy stem */}
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.8, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} metalness={0.9} roughness={0.1} transparent opacity={0} />
      </mesh>

      {/* Trophy cup */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.7, 0.3, 1, 20, 1, true]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} metalness={0.9} roughness={0.1} transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>

      {/* Trophy top */}
      <mesh position={[0, 0.9, 0]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={2} metalness={0.9} roughness={0.1} transparent opacity={0} />
      </mesh>

      {/* Glow */}
      <pointLight color={color} intensity={visible && hovered ? 3 : 0} distance={5} />
    </group>
  );
}

export default function AchievementTrophies({ visible }) {
  return (
    <group>
      {ACHIEVEMENTS.map((achievement, i) => (
        <Trophy key={achievement.id} achievement={achievement} index={i} visible={visible} />
      ))}
    </group>
  );
}
