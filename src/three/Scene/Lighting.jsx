"use client";

export default function Lighting() {
  return (
    <>
      <ambientLight intensity={0.25} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={2}
      />

      <pointLight
        position={[-5, 2, 5]}
        intensity={25}
        color="#00E5FF"
      />
    </>
  );
}