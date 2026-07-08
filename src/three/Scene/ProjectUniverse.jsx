"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PROJECTS } from "@/app/lib/data";
import { useScene } from "@/app/lib/sceneContext";
import { playUIClick } from "@/app/lib/audio";

// Planet positions in a solar system layout
const PLANET_CONFIGS = [
  { orbitRadius: 6,  orbitSpeed: 0.15, orbitOffset: 0,   size: 0.9 },
  { orbitRadius: 9,  orbitSpeed: 0.10, orbitOffset: 1.2, size: 1.1 },
  { orbitRadius: 12, orbitSpeed: 0.07, orbitOffset: 2.4, size: 0.8 },
  { orbitRadius: 15, orbitSpeed: 0.05, orbitOffset: 3.6, size: 1.3 },
  { orbitRadius: 4,  orbitSpeed: 0.25, orbitOffset: 0.6, size: 0.6 },
  { orbitRadius: 18, orbitSpeed: 0.04, orbitOffset: 4.8, size: 1.0 },
  { orbitRadius: 21, orbitSpeed: 0.03, orbitOffset: 5.8, size: 0.85 },
];

function Planet({ project, config, index, visible }) {
  const meshRef = useRef();
  const ringRef = useRef();
  const glowRef = useRef();
  const [hovered, setHovered] = useState(false);
  const opacityRef = useRef(0);
  const { setSelectedProject } = useScene();
  const angleRef = useRef(config.orbitOffset);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, visible ? 1 : 0, delta * 0.8);

    // Orbit
    angleRef.current += delta * config.orbitSpeed;
    const x = Math.cos(angleRef.current) * config.orbitRadius;
    const z = Math.sin(angleRef.current) * config.orbitRadius - 30;
    meshRef.current.position.x = x;
    meshRef.current.position.z = z;
    meshRef.current.rotation.y += delta * 0.5;

    meshRef.current.material.opacity = opacityRef.current;

    if (glowRef.current) {
      glowRef.current.position.x = x;
      glowRef.current.position.z = z;
      glowRef.current.material.opacity = opacityRef.current * (hovered ? 0.5 : 0.15);
      glowRef.current.scale.setScalar(hovered ? 1.6 : 1.2);
    }

    if (ringRef.current) {
      ringRef.current.material.opacity = opacityRef.current * 0.5;
    }

    // Hover scale
    const scale = hovered ? 1.3 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), delta * 4);
  });

  const handleClick = () => {
    if (!visible) return;
    playUIClick();
    setSelectedProject(project);
  };

  return (
    <group>
      {/* Orbit path */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -30]}>
        <torusGeometry args={[config.orbitRadius, 0.02, 8, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={visible ? 0.05 : 0} />
      </mesh>

      {/* Planet glow */}
      <mesh ref={glowRef} position={[0, 0, -30]}>
        <sphereGeometry args={[config.size * 1.8, 16, 16]} />
        <meshStandardMaterial
          color={project.ringColor}
          emissive={project.ringColor}
          emissiveIntensity={1}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Planet */}
      <mesh
        ref={meshRef}
        position={[config.orbitRadius, 0, -30]}
        onClick={handleClick}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = "default"; }}
      >
        <sphereGeometry args={[config.size, 32, 32]} />
        <meshStandardMaterial
          color={project.planetColor}
          emissive={project.ringColor}
          emissiveIntensity={0.3}
          roughness={0.7}
          metalness={0.2}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Ring on some planets */}
      {index % 2 === 0 && (
        <mesh ref={ringRef} position={[config.orbitRadius, 0, -30]} rotation={[Math.PI * 0.35, 0, 0]}>
          <torusGeometry args={[config.size * 1.5, 0.12, 4, 40]} />
          <meshStandardMaterial
            color={project.ringColor}
            emissive={project.ringColor}
            emissiveIntensity={2}
            transparent
            opacity={0}
          />
        </mesh>
      )}
    </group>
  );
}

export default function ProjectUniverse({ visible }) {
  const sunRef = useRef();

  useFrame((state, delta) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += delta * 0.2;
      sunRef.current.material.emissiveIntensity = 2 + Math.sin(state.clock.elapsedTime) * 0.5;
      sunRef.current.material.opacity = THREE.MathUtils.lerp(
        sunRef.current.material.opacity,
        visible ? 0.9 : 0,
        delta
      );
    }
  });

  return (
    <group>
      {/* Central star */}
      <mesh ref={sunRef} position={[0, 0, -30]}>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshStandardMaterial
          color="#FFD700"
          emissive="#FF8C00"
          emissiveIntensity={2}
          transparent
          opacity={0}
        />
      </mesh>
      <pointLight position={[0, 0, -30]} color="#FFD700" intensity={visible ? 5 : 0} distance={40} />

      {/* Planets */}
      {PROJECTS.map((project, i) => (
        <Planet
          key={project.id}
          project={project}
          config={PLANET_CONFIGS[i] || PLANET_CONFIGS[0]}
          index={i}
          visible={visible}
        />
      ))}
    </group>
  );
}
