"use client";

import BackgroundCanvas from "@/three/Scene/BackgroundCanvas";

import TypingText from "./TypingText";
import ProgressBar from "./ProgressBar";
import Experience from "@/three/Scene/Experience";

export default function LoadingScreen() {
  return (
    <section className="loader">

      <div className="canvas-container">
        <BackgroundCanvas />
      </div>

      <div className="loader-content">

        <h1 className="loader-title">
          SAHIL.EXE
        </h1>

        <TypingText />

        <ProgressBar />
        <Experience />

      </div>

    </section>
  );
}