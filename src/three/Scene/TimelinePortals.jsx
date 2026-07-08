"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TIMELINE } from "@/app/lib/data";
import { useScene } from "@/app/lib/sceneContext";

export default function TimelinePortals({ visible }) {
  const groupRef = useRef();
  const { setActiveTimelineIndex } = useScene();
  const opacityRef = useRef(0);

  useFrame((state, delta) => {
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, visible ? 1 : 0, delta * 0.8);

    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        child.children.forEach((mesh) => {
          if (mesh.material) {
            mesh.material.opacity = opacityRef.current;
          }
        });
      });
    }
  });

  return (
    <group ref={groupRef}>
      {TIMELINE.map((item, i) => {
        const zOffset = -35 - i * 8;
        return (
          <PortalGate
            key={`portal-${i}`}
            item={item}
            index={i}
            position={[
              Math.sin(i * 0.8) * 3,
              Math.cos(i * 0.5) * 1.5,
              zOffset,
            ]}
            visible={visible}
            onEnter={() => setActiveTimelineIndex(i)}
          />
        );
      })}
    </group>
  );
}

function PortalGate({ item, index, position, visible, onEnter }) {
  const ringRef = useRef();
  const innerRef = useRef();
  const opacityRef = useRef(0);
  const colors = ["#00E5FF", "#7B61FF", "#9F5CFF", "#1DB954", "#FFD700", "#FF6B6B", "#00E5FF"];

  useFrame((state, delta) => {
    opacityRef.current = THREE.MathUtils.lerp(opacityRef.current, visible ? 1 : 0, delta * 0.8);
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (0.5 + index * 0.1);
      ringRef.current.material.opacity = opacityRef.current * 0.8;
    }
    if (innerRef.current) {
      const pulse = 0.8 + Math.sin(state.clock.elapsedTime * 2 + index) * 0.2;
      innerRef.current.scale.setScalar(pulse);
      innerRef.current.material.opacity = opacityRef.current * 0.3;
    }
  });

  const color = colors[index % colors.length];

  return (
    <group position={position}>
      {/* Portal ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2, 0.08, 16, 60]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={3}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Inner portal glow */}
      <mesh ref={innerRef} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1}
          transparent
          opacity={0}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Point light */}
      <pointLight color={color} intensity={visible ? 2 : 0} distance={8} />
    </group>
  );
}
