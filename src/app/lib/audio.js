"use client";

// Simple audio manager using Web Audio API (no howler needed for basic use)
// Howler is available as fallback

let audioCtx = null;
let ambientNode = null;
let gainNode = null;
let muted = false;

function getAudioContext() {
  if (!audioCtx && typeof window !== "undefined") {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    gainNode = audioCtx.createGain();
    gainNode.connect(audioCtx.destination);
  }
  return audioCtx;
}

export function playUIClick() {
  try {
    const ctx = getAudioContext();
    if (!ctx || muted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {}
}

export function playBootBeep() {
  try {
    const ctx = getAudioContext();
    if (!ctx || muted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "square";
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {}
}

export function playAccessGranted() {
  try {
    const ctx = getAudioContext();
    if (!ctx || muted) return;
    const notes = [440, 550, 660, 880];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.1);
      gain.gain.setValueAtTime(0.06, ctx.currentTime + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.2);
      osc.start(ctx.currentTime + i * 0.1);
      osc.stop(ctx.currentTime + i * 0.1 + 0.2);
    });
  } catch (e) {}
}

export function playPulse() {
  try {
    const ctx = getAudioContext();
    if (!ctx || muted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(60, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.3);
  } catch (e) {}
}

export function startAmbient() {
  try {
    const ctx = getAudioContext();
    if (!ctx || muted || ambientNode) return;
    if (ctx.state === "suspended") ctx.resume();

    // Create subtle ambient drone
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    const gain2 = ctx.createGain();
    const masterGain = ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(55, ctx.currentTime);
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(82.5, ctx.currentTime);

    gain1.gain.setValueAtTime(0.03, ctx.currentTime);
    gain2.gain.setValueAtTime(0.02, ctx.currentTime);
    masterGain.gain.setValueAtTime(muted ? 0 : 0.4, ctx.currentTime);

    osc1.connect(gain1);
    osc2.connect(gain2);
    gain1.connect(masterGain);
    gain2.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start();
    osc2.start();

    ambientNode = { osc1, osc2, masterGain };
  } catch (e) {}
}

export function setMuted(value) {
  muted = value;
  if (ambientNode) {
    try {
      const ctx = getAudioContext();
      ambientNode.masterGain.gain.setTargetAtTime(
        value ? 0 : 0.4,
        ctx.currentTime,
        0.3
      );
    } catch (e) {}
  }
}

export function resumeAudio() {
  try {
    const ctx = getAudioContext();
    if (ctx && ctx.state === "suspended") ctx.resume();
  } catch (e) {}
}
