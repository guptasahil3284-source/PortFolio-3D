"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SALESFORCE_MODULES } from "@/app/lib/data";

function ModuleSphere({ module, index, total, visible }) {
  const meshRef = useRef();
  const opacityRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  const angle = (index / total) * Math.PI * 2;
  const radius = 5;
  const basePos = [
    Math.cos(angle) * radius,
    Math.sin(angle * 0.5) * 1.5,
    Math.sin(angle) * radius - 22,
  ];

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, visible ? 1 : 0, delta * 0.8);

    // Orbit around cloud center
    const orbitAngle = angle + t * 0.3;
    meshRef.current.position.x = Math.cos(orbitAngle) * radius;
    meshRef.current.position.y = Math.sin(t * 0.5 + index) * 1.5;
    meshRef.current.position.z = Math.sin(orbitAngle) * radius - 22;

    // Hover scale
    const scale = hovered ? 1.4 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), delta * 5);

    meshRef.current.material.opacity = opacityRef.current;
    meshRef.current.material.emissiveIntensity = hovered ? 3 : 1.5;
  });

  return (
    <mesh
      ref={meshRef}
      position={basePos}
      onPointerOver={() => { setHovered(true); }}
      onPointerOut={() => { setHovered(false); }}
    >
      <sphereGeometry args={[0.6, 24, 24]} />
      <meshStandardMaterial
        color={module.color}
        emissive={module.color}
        emissiveIntensity={1.5}
        transparent
        opacity={0}
        roughness={0.1}
        metalness={0.9}
      />
    </mesh>
  );
}

export default function SalesforceCloud({ visible }) {
  const cloudRef = useRef();
  const opacityRef = useRef(0);

  useFrame((state, delta) => {
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, visible ? 1 : 0, delta * 0.6);
    if (cloudRef.current) {
      cloudRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      cloudRef.current.material.opacity = opacityRef.current * 0.4;
    }
  });

  return (
    <group>
      {/* Main cloud sphere */}
      <mesh ref={cloudRef} position={[0, 0, -22]}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshStandardMaterial
          color="#00A1E0"
          emissive="#00A1E0"
          emissiveIntensity={0.8}
          transparent
          opacity={0}
          wireframe
        />
      </mesh>

      {/* Inner core */}
      <mesh position={[0, 0, -22]}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial
          color="#00A1E0"
          emissive="#00A1E0"
          emissiveIntensity={visible ? 2 : 0}
          transparent
          opacity={visible ? 0.3 : 0}
        />
      </mesh>

      {/* Light from center */}
      <pointLight position={[0, 0, -22]} color="#00A1E0" intensity={visible ? 3 : 0} distance={20} />

      {/* Module spheres */}
      {SALESFORCE_MODULES.map((mod, i) => (
        <ModuleSphere
          key={mod.name}
          module={mod}
          index={i}
          total={SALESFORCE_MODULES.length}
          visible={visible}
        />
      ))}
    </group>
  );
}
