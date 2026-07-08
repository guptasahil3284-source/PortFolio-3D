"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

export default function FaceReveal({ visible }) {
  const groupRef = useRef();
  const opacityRef = useRef(0);
  const [iframeVisible, setIframeVisible] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  // Track mouse for ambient rim lights
  useEffect(() => {
    const handler = (e) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 0.15,
        y: -(e.clientY / window.innerHeight - 0.5) * 0.15,
      };
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  // Show iframe after a short delay when visible
  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setIframeVisible(true), 400);
      return () => clearTimeout(t);
    } else {
      setIframeVisible(false);
    }
  }, [visible]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Gentle ambient drift
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouseRef.current.x,
      delta * 1.5
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mouseRef.current.y,
      delta * 1.5
    );

    // Subtle float
    groupRef.current.position.y = Math.sin(t * 0.4) * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Rim / ambient lights for atmosphere */}
      <pointLight position={[-3, 1, 2]} color="#00E5FF" intensity={visible ? 4 : 0} distance={10} />
      <pointLight position={[3, -1, 2]} color="#7B61FF" intensity={visible ? 3 : 0} distance={10} />
      <pointLight position={[0, 4, 1]} color="#ffffff" intensity={visible ? 1 : 0} distance={8} />

      {/* Floating micro particles around the model */}
      {Array.from({ length: 30 }, (_, i) => {
        const angle = (i / 30) * Math.PI * 2;
        const radius = 2.2 + (i % 3) * 0.4;
        const px = Math.cos(angle) * radius;
        const py = (Math.random() - 0.5) * 5;
        const pz = Math.sin(angle) * radius * 0.4 - 1;
        return (
          <mesh key={i} position={[px, py, pz]}>
            <sphereGeometry args={[0.012 + (i % 3) * 0.008, 6, 6]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#00E5FF" : "#7B61FF"}
              emissive={i % 2 === 0 ? "#00E5FF" : "#7B61FF"}
              emissiveIntensity={visible ? 4 : 0}
              transparent
              opacity={visible ? 0.8 : 0}
            />
          </mesh>
        );
      })}

      {/* Sketchfab 3D model iframe via Html */}
      <Html
        center
        distanceFactor={10}
        position={[0, 0, 0]}
        style={{
          width: "520px",
          height: "520px",
          opacity: iframeVisible ? 1 : 0,
          transition: "opacity 1.2s ease",
          pointerEvents: iframeVisible ? "all" : "none",
          borderRadius: "50%",
          overflow: "hidden",
        }}
        zIndexRange={[10, 20]}
      >
        <div className="face-model-wrapper">
          {/* Glow ring behind iframe */}
          <div className="face-model-glow" />

          <iframe
            title="BASE MESH HEAD MALE SEMI-REAL STYLE #1"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; fullscreen; xr-spatial-tracking"
            src="https://sketchfab.com/models/018c870e9544425e85ee0b1709cdd3ff/embed?autospin=0.2&autostart=1&ui_controls=0&ui_infos=0&ui_inspector=0&ui_stop=0&ui_watermark=0&ui_watermark_link=0&ui_ar=0&ui_help=0&ui_settings=0&ui_vr=0&ui_fullscreen=0&ui_annotations=0&dnt=1"
            style={{
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: "50%",
              background: "transparent",
            }}
          />

          {/* Overlay label */}
          <div className="face-model-label">
            <span className="face-label-tag">// NEURAL IDENTITY</span>
          </div>
        </div>
      </Html>
    </group>
  );
}
