"use client";

import { useEffect, useState } from "react";

export default function ProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }

        return prev + 1;
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="progress-wrapper">
      <div
        className="progress-fill"
        style={{ width: `${progress}%` }}
      />

      <span className="progress-text">{progress}%</span>
    </div>
  );
}