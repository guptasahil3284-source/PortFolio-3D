"use client";

import { useState } from "react";
import { useScene, SCENES } from "@/app/lib/sceneContext";
import { PERSONAL } from "@/app/lib/data";
import { playUIClick } from "@/app/lib/audio";

export default function ContactTerminal() {
  const { currentScene } = useScene();
  const visible = currentScene === SCENES.CONTACT;

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    playUIClick();
    setSending(true);

    // Simulate send (replace with EmailJS in production)
    await new Promise((r) => setTimeout(r, 1500));
    setSent(true);
    setSending(false);
  };

  return (
    <div className={`scene-contact ${visible ? "visible" : ""}`}>
      <div className="contact-terminal">
        {/* Terminal top bar */}
        <div className="terminal-topbar">
          <div className="terminal-dot red" />
          <div className="terminal-dot yellow" />
          <div className="terminal-dot green" />
          <span className="terminal-title">sahil@neural:~$ connect</span>
        </div>

        {/* Terminal body */}
        <div className="terminal-body">
          {!sent ? (
            <>
              <p className="terminal-prompt">
                &gt; <span>connect sahil</span>
              </p>
              <p className="terminal-prompt" style={{ color: "var(--success)", marginBottom: "2rem", marginTop: "-1rem" }}>
                ✓ Connection available. Fill the form to establish link.
              </p>

              <form className="terminal-form" onSubmit={handleSubmit}>
                <div className="terminal-field">
                  <label>NAME:</label>
                  <input
                    className="terminal-input"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div className="terminal-field">
                  <label>EMAIL:</label>
                  <input
                    className="terminal-input"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div className="terminal-field">
                  <label>MESSAGE:</label>
                  <textarea
                    className="terminal-textarea"
                    placeholder="What's on your mind?"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="terminal-submit" disabled={sending}>
                  {sending ? (
                    <>
                      <span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>◌</span>
                      ESTABLISHING...
                    </>
                  ) : (
                    <>▶ SEND</>
                  )}
                </button>
              </form>

              {/* Direct email fallback */}
              <div className="terminal-direct-email">
                <span style={{ color: "rgba(255,255,255,0.3)" }}>or reach me directly →</span>
                <a href={`mailto:${PERSONAL.email}`} className="terminal-email-link">
                  {PERSONAL.email}
                </a>
              </div>
            </>
          ) : (
            <div className="terminal-success show">
              <div className="terminal-success-icon">✅</div>
              <div style={{ fontFamily: "var(--font-mono)", color: "var(--success)", fontSize: "1rem", marginBottom: "0.5rem" }}>
                Connection Established.
              </div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem" }}>
                Message received. I&apos;ll get back to you soon.
              </div>
              <div style={{ marginTop: "1.5rem", color: "var(--primary)", fontSize: "0.8rem" }}>
                Or reach me directly:{" "}
                <a href={`mailto:${PERSONAL.email}`} style={{ color: "var(--primary)", textDecoration: "underline" }}>
                  {PERSONAL.email}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
