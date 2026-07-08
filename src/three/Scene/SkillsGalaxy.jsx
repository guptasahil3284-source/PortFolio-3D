"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SKILLS } from "@/app/lib/data";
import { useScene } from "@/app/lib/sceneContext";
import { playUIClick } from "@/app/lib/audio";

// Hex grid positions in 3D space
const HEX_POSITIONS = SKILLS.map((_, i) => {
  const cols = 4;
  const row = Math.floor(i / cols);
  const col = i % cols;
  const offsetX = row % 2 === 0 ? 0 : 2;
  return [
    (col - cols / 2) * 4.5 + offsetX,
    (row - 2) * -4,
    (Math.random() - 0.5) * 6,
  ];
});

function HexNode({ skill, position, index, visible }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const glowRef = useRef();
  const [hovered, setHovered] = useState(false);
  const opacityRef = useRef(0);
  const { setSelectedSkill } = useScene();

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const target = visible ? 1 : 0;
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, target, delta * 0.6);

    const t = state.clock.elapsedTime + index * 0.5;

    // Float animation on group
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.3;
    }
    meshRef.current.rotation.z += delta * 0.2;

    // Hover scale
    const targetScale = hovered ? 1.3 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5);

    // Opacity
    meshRef.current.material.opacity = opacityRef.current;
    if (glowRef.current) {
      glowRef.current.material.opacity = opacityRef.current * (hovered ? 0.8 : 0.3);
    }
  });

  const handleClick = () => {
    if (!visible) return;
    playUIClick();
    setSelectedSkill(skill);
  };

  return (
    <group ref={groupRef} position={position}>
      {/* Glow ring */}
      <mesh ref={glowRef} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[1.1, 1.1, 0.05, 6]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={2}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Main hex */}
      <mesh
        ref={meshRef}
        rotation={[0, 0, Math.PI / 6]}
        onClick={handleClick}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = "default"; }}
      >
        <cylinderGeometry args={[0.9, 0.9, 0.2, 6]} />
        <meshStandardMaterial
          color="#0a0a1a"
          emissive={skill.color}
          emissiveIntensity={hovered ? 0.5 : 0.15}
          transparent
          opacity={0}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Confidence ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.15]}>
        <torusGeometry args={[1.0, 0.03, 8, 48, (skill.confidence / 100) * Math.PI * 2]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={3}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
}

export default function SkillsGalaxy({ visible }) {
  return (
    <group position={[0, 0, -5]}>
      {SKILLS.map((skill, i) => (
        <HexNode
          key={skill.name}
          skill={skill}
          position={HEX_POSITIONS[i]}
          index={i}
          visible={visible}
        />
      ))}
    </group>
  );
}
