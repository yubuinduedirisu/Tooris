"use client";
import { useState, useEffect } from "react";
export default function FaceTwo() {
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [allowed, setAllowed] = useState(false);
  useEffect(() => { if (sessionStorage.getItem("tooris_face1") === "verified") setAllowed(true); }, []);
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!allowed) { setMsg("Start from verification first."); return; }
    const expected = sessionStorage.getItem("tooris_magic_hash");
    // In production: server verifies hash, expiry, single-use, transaction binding
    if (code === expected && code.length === 6) {
      sessionStorage.removeItem("tooris_magic_hash"); // single-use: consumed
      sessionStorage.setItem("tooris_face2", "verified");
      setMsg("Gateway verified ✓ Opening...");
      setTimeout(() => { window.location.href = "/"; }, 800);
    } else { setMsg("Invalid code. Try again or restart verification."); }
  }
  if (!allowed) return <main style={{ padding: 32, fontFamily: "sans-serif", maxWidth: 420, margin: "0 auto" }}><h1>Verification Required</h1><p>Please start from verification first.</p><a href="/enter">Go to Verification</a></main>;
  return (
    <main style={{ padding: 32, fontFamily: "sans-serif", maxWidth: 420, margin: "0 auto", background: "#f5f5f5", minHeight: "100vh" }}>
      <div style={{ background: "#fff", padding: 20, borderRadius: 12, textAlign: "center" }}>
        <p style={{ fontSize: 28 }}>🔒</p>
        <h2>Secure Continuation</h2>
        <p>Enter the 6-digit secure code to continue.</p>
        <p style={{ fontSize: 12, color: "#888" }}>DEMO: Your code is shown in console for testing. In production it is sent via approved channel (WhatsApp / institution) and only hash is stored.</p>
        <form onSubmit={submit}>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="6-digit code" maxLength={6} style={{ display: "block", width: "100%", padding: 14, marginBottom: 12, textAlign: "center", fontSize: 20, letterSpacing: 4 }} />
          <button style={{ width: "100%", padding: 14 }}>Continue →</button>
        </form>
        <p>{msg}</p>
        <a href="/enter">Restart Verification</a>
      </div>
    </main>
  );
}
