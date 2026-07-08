"use client";

import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useScene, SCENES } from "@/app/lib/sceneContext";
import * as THREE from "three";

const CAMERA_POSITIONS = {
  [SCENES.PARTICLES]: new THREE.Vector3(0, 0, 12),
  [SCENES.FACE]: new THREE.Vector3(0, 0, 6),
  [SCENES.NEURAL]: new THREE.Vector3(0, 0, 20),
  [SCENES.ABOUT]: new THREE.Vector3(-4, 0, 14),
  [SCENES.SKILLS]: new THREE.Vector3(0, 0, 22),
  [SCENES.DSA]: new THREE.Vector3(8, 0, 18),
  [SCENES.SALESFORCE]: new THREE.Vector3(-8, 0, 18),
  [SCENES.PROJECTS]: new THREE.Vector3(0, -4, 25),
  [SCENES.TIMELINE]: new THREE.Vector3(0, 0, 30),
  [SCENES.ACHIEVEMENTS]: new THREE.Vector3(4, 4, 20),
  [SCENES.RESUME]: new THREE.Vector3(0, 0, 15),
  [SCENES.CONTACT]: new THREE.Vector3(0, 0, 12),
  [SCENES.ENDING]: new THREE.Vector3(0, 8, 40),
};

export default function CameraController() {
  const { camera } = useThree();
  const { currentScene } = useScene();
  const targetPos = useRef(new THREE.Vector3(0, 0, 12));
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  useFrame((state, delta) => {
    const target = CAMERA_POSITIONS[currentScene] || new THREE.Vector3(0, 0, 12);
    targetPos.current.lerp(target, delta * 0.8);

    // Apply mouse parallax
    const mx = mouseRef.current.x * 0.3;
    const my = mouseRef.current.y * 0.3;

    camera.position.lerp(
      new THREE.Vector3(
        targetPos.current.x + mx,
        targetPos.current.y + my,
        targetPos.current.z
      ),
      delta * 1.5
    );

    camera.lookAt(0, 0, 0);
  });

  return null;
}
