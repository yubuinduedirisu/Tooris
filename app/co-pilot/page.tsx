"use client";
import { useState } from "react";
export default function CoPilot() {
  const [out, setOut] = useState("");
  return (
    <main style={{ padding: 20, maxWidth: 600, margin: "auto", fontFamily: "sans-serif" }}>
      <h1>18. Teacher Co-Pilot AI</h1>
      <p>Topic: Fractions</p>
      <button onClick={() => setOut("Lesson: 1. Introduction 2. Examples 3. Practice 4. Quiz")} style={{ padding: 12, background: "#000", color: "#fff", borderRadius: 8 }}>
        Generate Lesson
      </button>
      <p>{out}</p>
      <p><a href="/languages">← Languages</a> | <a href="/analytics">Analytics →</a></p>
    </main>
  );
}
