"use client";

import { useMemo, useRef, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { playPulse } from "@/app/lib/audio";

const NODE_COUNT = 80;
const CONNECTION_DIST = 8;

function generateNeuralData() {
  const nodes = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const r = 5 + Math.random() * 15;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    nodes.push({
      x: r * Math.sin(phi) * Math.cos(theta),
      y: r * Math.sin(phi) * Math.sin(theta) * 0.6,
      z: r * Math.cos(phi),
      size: 0.05 + Math.random() * 0.15,
      color: Math.random() < 0.5 ? "#00E5FF" : Math.random() < 0.5 ? "#7B61FF" : "#9F5CFF",
      pulseSpeed: 0.5 + Math.random() * 2,
      pulseOffset: Math.random() * Math.PI * 2,
    });
  }

  // Build connections
  const connections = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    for (let j = i + 1; j < NODE_COUNT; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dz = nodes[i].z - nodes[j].z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < CONNECTION_DIST && connections.length < 200) {
        connections.push({ from: i, to: j, dist });
      }
    }
  }

  return { nodes, connections };
}

function NeuralLines({ nodes, connections, visible, opacityRef }) {
  const ref = useRef();

  const linePositions = useMemo(() => {
    const positions = new Float32Array(connections.length * 6);
    connections.forEach((conn, i) => {
      const from = nodes[conn.from];
      const to = nodes[conn.to];
      positions[i * 6] = from.x;
      positions[i * 6 + 1] = from.y;
      positions[i * 6 + 2] = from.z;
      positions[i * 6 + 3] = to.x;
      positions[i * 6 + 4] = to.y;
      positions[i * 6 + 5] = to.z;
    });
    return positions;
  }, [nodes, connections]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.material.opacity = THREE.MathUtils.lerp(
        ref.current.material.opacity,
        visible ? opacityRef.current * 0.2 : 0,
        delta * 1.5
      );
    }
  });

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#00E5FF" transparent opacity={0} linewidth={1} />
    </lineSegments>
  );
}

function NeuralNodes({ nodes, visible, opacityRef }) {
  const meshRefs = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    nodes.forEach((node, i) => {
      const mesh = meshRefs.current[i];
      if (!mesh) return;
      // Pulse scale
      const pulse = 1 + Math.sin(t * node.pulseSpeed + node.pulseOffset) * 0.3;
      mesh.scale.setScalar(pulse);
      // Fade
      mesh.material.opacity = THREE.MathUtils.lerp(
        mesh.material.opacity,
        visible ? opacityRef.current * 0.9 : 0,
        0.05
      );
    });
  });

  return (
    <group>
      {nodes.map((node, i) => (
        <mesh
          key={i}
          ref={(el) => (meshRefs.current[i] = el)}
          position={[node.x, node.y, node.z]}
        >
          <sphereGeometry args={[node.size, 12, 12]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={2}
            transparent
            opacity={0}
          />
        </mesh>
      ))}
    </group>
  );
}

// Traveling pulses along connections
function ElectricalPulses({ nodes, connections, visible }) {
  const pulsesRef = useRef(
    connections.slice(0, 40).map(() => ({
      t: Math.random(),
      speed: 0.3 + Math.random() * 0.7,
    }))
  );

  const meshRefs = useRef([]);

  useFrame((_, delta) => {
    pulsesRef.current.forEach((pulse, i) => {
      pulse.t = (pulse.t + delta * pulse.speed) % 1;
      const conn = connections[i % connections.length];
      const from = nodes[conn.from];
      const to = nodes[conn.to];
      const mesh = meshRefs.current[i];
      if (!mesh) return;
      mesh.position.set(
        from.x + (to.x - from.x) * pulse.t,
        from.y + (to.y - from.y) * pulse.t,
        from.z + (to.z - from.z) * pulse.t
      );
      mesh.material.opacity = visible ? 0.8 : 0;
    });
  });

  return (
    <group>
      {pulsesRef.current.map((_, i) => (
        <mesh key={i} ref={(el) => (meshRefs.current[i] = el)}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#00E5FF"
            emissiveIntensity={4}
            transparent
            opacity={0}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function NeuralNetwork({ visible }) {
  const opacityRef = useRef(0);
  const groupRef = useRef();

  const { nodes, connections } = useMemo(() => generateNeuralData(), []);

  useFrame((state, delta) => {
    opacityRef.current = THREE.MathUtils.lerp(
      opacityRef.current,
      visible ? 1 : 0,
      delta * 0.8
    );
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      <NeuralLines nodes={nodes} connections={connections} visible={visible} opacityRef={opacityRef} />
      <NeuralNodes nodes={nodes} visible={visible} opacityRef={opacityRef} />
      <ElectricalPulses nodes={nodes} connections={connections} visible={visible} />
    </group>
  );
}
