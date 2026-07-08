"use client";

import { useEffect, useState } from "react";

const messages = [
  "Initializing Neural Interface...",
  "Loading Memories...",
  "Loading Skills...",
  "Loading Projects...",
  "Loading Experience...",
  "Synchronizing Brain...",
  "100% Complete",
];

export default function TypingText() {
  const [text, setText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= messages.length) return;

    let charIndex = 0;

    const interval = setInterval(() => {
      setText(messages[lineIndex].slice(0, charIndex + 1));
      charIndex++;

      if (charIndex === messages[lineIndex].length) {
        clearInterval(interval);

        setTimeout(() => {
          setLineIndex((prev) => prev + 1);
        }, 500);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [lineIndex]);

  return (
    <div className="typing-container">
      {messages.slice(0, lineIndex).map((msg, index) => (
        <p key={index}>{msg}</p>
      ))}

      {lineIndex < messages.length && (
        <p>
          {text}
          <span className="cursor">|</span>
        </p>
      )}
    </div>
  );
}