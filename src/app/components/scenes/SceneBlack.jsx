"use client";

import { useEffect, useState } from "react";

export default function SceneBlack({ onDone }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Show blinking cursor for 2 seconds then transition
    const timer = setTimeout(() => {
      setHidden(true);
      setTimeout(onDone, 1000);
    }, 2000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className={`scene-black ${hidden ? "hidden" : ""}`}>
      <span className="cursor-blink">_</span>
    </div>
  );
}
