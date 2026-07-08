"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LEETCODE_STATS } from "@/app/lib/data";

// Animated sorting bars
function SortingBars({ visible }) {
  const bars = useMemo(() => Array.from({ length: 16 }, (_, i) => ({ height: 0.5 + Math.random() * 3, pos: i })), []);
  const barsRef = useRef([]);
  const phaseRef = useRef(0);

  useFrame((state, delta) => {
    if (!visible) return;
    phaseRef.current += delta * 0.4;
    bars.forEach((bar, i) => {
      const mesh = barsRef.current[i];
      if (!mesh) return;
      // Bubble sort animation
      const t = Math.sin(state.clock.elapsedTime * 0.5 + i * 0.3);
      const targetH = 0.3 + ((i + Math.floor(phaseRef.current)) % 16) / 5;
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetH, delta * 2);
      mesh.position.y = mesh.scale.y / 2 - 1;
      mesh.material.emissiveIntensity = 0.5 + t * 0.5;
      mesh.material.opacity = visible ? 0.8 : 0;
    });
  });

  return (
    <group position={[-6, -3, -15]}>
      {bars.map((bar, i) => (
        <mesh
          key={i}
          ref={(el) => (barsRef.current[i] = el)}
          position={[i * 0.7 - 5, 0, 0]}
        >
          <boxGeometry args={[0.5, 1, 0.3]} />
          <meshStandardMaterial
            color="#00E5FF"
            emissive="#00E5FF"
            emissiveIntensity={1}
            transparent
            opacity={0}
          />
        </mesh>
      ))}
    </group>
  );
}

// Binary tree
function BinaryTree({ visible }) {
  const lines = useMemo(() => {
    const result = [];
    // Generate binary tree edges
    const levels = 5;
    const positions = {};

    const addNode = (id, level, x) => {
      positions[id] = { x, y: -level * 2 };
      if (level < levels - 1) {
        const spread = 8 / Math.pow(2, level);
        addNode(id * 2, level + 1, x - spread);
        addNode(id * 2 + 1, level + 1, x + spread);
        result.push({ from: positions[id], toLeft: { x: x - spread, y: -(level + 1) * 2 }, toRight: { x: x + spread, y: -(level + 1) * 2 } });
      }
    };

    addNode(1, 0, 0);
    return result;
  }, []);

  const posArr = useMemo(() => {
    const arr = [];
    lines.forEach(({ from, toLeft, toRight }) => {
      arr.push(from.x, from.y, 0, toLeft.x, toLeft.y, 0);
      arr.push(from.x, from.y, 0, toRight.x, toRight.y, 0);
    });
    return new Float32Array(arr);
  }, [lines]);

  const lineRef = useRef();

  useFrame((_, delta) => {
    if (lineRef.current) {
      lineRef.current.material.opacity = THREE.MathUtils.lerp(
        lineRef.current.material.opacity,
        visible ? 0.6 : 0,
        delta * 1.2
      );
    }
  });

  return (
    <group position={[6, 8, -15]}>
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[posArr, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7B61FF" transparent opacity={0} />
      </lineSegments>

      {/* Nodes at each position */}
      {lines.map((line, i) => (
        <mesh key={i} position={[line.from.x, line.from.y, 0]}>
          <sphereGeometry args={[0.2, 12, 12]} />
          <meshStandardMaterial color="#7B61FF" emissive="#7B61FF" emissiveIntensity={2} transparent opacity={visible ? 0.9 : 0} />
        </mesh>
      ))}
    </group>
  );
}

export default function DSACore({ visible }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <SortingBars visible={visible} />
      <BinaryTree visible={visible} />

      {/* Graph nodes */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const r = 4;
        return (
          <mesh key={i} position={[Math.cos(angle) * r, Math.sin(angle) * r * 0.5 + 2, -18]}>
            <sphereGeometry args={[0.18, 12, 12]} />
            <meshStandardMaterial
              color="#9F5CFF"
              emissive="#9F5CFF"
              emissiveIntensity={visible ? 2 : 0}
              transparent
              opacity={visible ? 0.8 : 0}
            />
          </mesh>
        );
      })}
    </group>
  );
}
