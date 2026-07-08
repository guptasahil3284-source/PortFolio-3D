"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function ParticleField() {
  const ref = useRef();

  const particles = useMemo(() => {
    const array = new Float32Array(3000);

    for (let i = 0; i < 3000; i++) {
      array[i] = (Math.random() - 0.5) * 20;
    }

    return array;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y = state.clock.elapsedTime * 0.03;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#00E5FF"
        size={0.03}
        sizeAttenuation
      />
    </points>
  );
}