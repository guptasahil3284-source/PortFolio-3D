"use client";

import { useEffect, useRef } from "react";

const TRAIL_LENGTH = 20;

export default function CustomCursor() {
  const dotRef        = useRef(null);   // inner sharp dot
  const ringRef       = useRef(null);   // outer ring (lerps)
  const trailRefs     = useRef([]);     // trail dots
  const posRef        = useRef({ x: -200, y: -200 });
  const ringPosRef    = useRef({ x: -200, y: -200 });
  const trailPos      = useRef(Array.from({ length: TRAIL_LENGTH }, () => ({ x: -200, y: -200 })));
  const isHovering    = useRef(false);
  const isClicking    = useRef(false);
  const rafRef        = useRef(null);

  useEffect(() => {
    // ── Hide native cursor globally ──────────────────────────
    document.documentElement.style.cursor = "none";

    // ── Track mouse position ─────────────────────────────────
    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };

    // ── Hover detection on interactive elements ──────────────
    const onEnter = () => { isHovering.current = true; };
    const onLeave = () => { isHovering.current = false; };

    const SELECTORS = [
      "a", "button", "[role=button]",
      ".ach-card", ".sf-module-card", ".dsa-topic-card",
      ".skill-card", ".proj2-list-item", ".nav-item",
      "input", "textarea", "select",
      "[data-cursor-hover]",
    ].join(", ");

    const addHoverListeners = () => {
      document.querySelectorAll(SELECTORS).forEach((el) => {
        el.addEventListener("mouseenter", onEnter, { passive: true });
        el.addEventListener("mouseleave", onLeave, { passive: true });
      });
    };

    // Re-attach when DOM changes (new overlays mount)
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });
    addHoverListeners();

    // ── Click burst ──────────────────────────────────────────
    const onDown = () => { isClicking.current = true; };
    const onUp   = () => { isClicking.current = false; };

    // ── Hide when leaving window ─────────────────────────────
    const onLeaveWindow = () => { posRef.current = { x: -400, y: -400 }; };

    window.addEventListener("mousemove",   onMove,        { passive: true });
    window.addEventListener("mousedown",   onDown,        { passive: true });
    window.addEventListener("mouseup",     onUp,          { passive: true });
    document.addEventListener("mouseleave", onLeaveWindow, { passive: true });

    // ── Animation loop ───────────────────────────────────────
    const lerp = (a, b, t) => a + (b - a) * t;

    const tick = () => {
      const { x, y } = posRef.current;
      const hover    = isHovering.current;
      const clicking = isClicking.current;

      // --- Inner dot: snap to cursor
      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate(${x - 4}px, ${y - 4}px) scale(${clicking ? 0.5 : hover ? 1.5 : 1})`;
      }

      // --- Outer ring: lerp toward cursor
      ringPosRef.current.x = lerp(ringPosRef.current.x, x, 0.12);
      ringPosRef.current.y = lerp(ringPosRef.current.y, y, 0.12);
      const rx = ringPosRef.current.x;
      const ry = ringPosRef.current.y;

      if (ringRef.current) {
        const size = clicking ? 52 : hover ? 48 : 32;
        const half = size / 2;
        ringRef.current.style.transform = `translate(${rx - half}px, ${ry - half}px)`;
        ringRef.current.style.width  = `${size}px`;
        ringRef.current.style.height = `${size}px`;
        ringRef.current.style.borderColor = hover
          ? "rgba(123,97,255,0.9)"
          : clicking
          ? "rgba(255,107,107,0.9)"
          : "rgba(0,229,255,0.7)";
        ringRef.current.style.boxShadow = hover
          ? "0 0 18px rgba(123,97,255,0.6), 0 0 6px rgba(123,97,255,0.4)"
          : clicking
          ? "0 0 24px rgba(255,107,107,0.8)"
          : "0 0 14px rgba(0,229,255,0.45), 0 0 4px rgba(0,229,255,0.25)";
        ringRef.current.style.opacity = "1";
      }

      // --- Trail: shift positions, oldest = last
      const trail = trailPos.current;
      for (let i = TRAIL_LENGTH - 1; i > 0; i--) {
        trail[i].x = lerp(trail[i].x, trail[i - 1].x, 0.35);
        trail[i].y = lerp(trail[i].y, trail[i - 1].y, 0.35);
      }
      trail[0].x = lerp(trail[0].x, x, 0.35);
      trail[0].y = lerp(trail[0].y, y, 0.35);

      trailRefs.current.forEach((el, i) => {
        if (!el) return;
        const t  = trail[i];
        // Size shrinks from 7 → 1.5
        const sz = 7 * (1 - i / TRAIL_LENGTH) + 1.5;
        // Opacity fades
        const op = (1 - i / TRAIL_LENGTH) * 0.55;
        // Color shifts cyan → purple along trail
        const hue = 185 + (i / TRAIL_LENGTH) * 85; // 185 = cyan, 270 = purple
        el.style.transform   = `translate(${t.x - sz / 2}px, ${t.y - sz / 2}px)`;
        el.style.width       = `${sz}px`;
        el.style.height      = `${sz}px`;
        el.style.opacity     = `${op}`;
        el.style.background  = `hsl(${hue}, 100%, 65%)`;
        el.style.boxShadow   = `0 0 ${sz * 1.8}px hsl(${hue}, 100%, 65%)`;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      document.documentElement.style.cursor = "";
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove",    onMove);
      window.removeEventListener("mousedown",    onDown);
      window.removeEventListener("mouseup",      onUp);
      document.removeEventListener("mouseleave", onLeaveWindow);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Trail dots */}
      {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (trailRefs.current[i] = el)}
          className="cursor-trail-dot"
        />
      ))}

      {/* Inner dot */}
      <div ref={dotRef} className="cursor-dot" />

      {/* Outer ring */}
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
