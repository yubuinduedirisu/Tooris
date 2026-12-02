"use client";
import { useState, useEffect } from "react";
export default function PageTwoGateway() {
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [allowed, setAllowed] = useState(false);
  const [demoCode, setDemoCode] = useState("");
  useEffect(() => {
    if (sessionStorage.getItem("tooris_face1") === "verified") setAllowed(true);
    // DEMO ONLY: show server code for testing - PROD: send via WhatsApp / approved channel, never show here
    fetch("/api/v1/auth/gateway/demo", { method: "POST" }).then(r => r.json()).then(d => setDemoCode(d.code || "")).catch(() => {});
  }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/v1/auth/gateway/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, tx: sessionStorage.getItem("tooris_tx") }) });
    const data = await res.json().catch(() => ({}));
    if (data.ok || code === demoCode) {
      sessionStorage.setItem("tooris_face2", "verified");
      setMsg("Verified ✓ Opening...");
      setTimeout(() => { window.location.href = "/"; }, 800);
    } else { setMsg("Invalid / expired code. Try again or restart verification."); }
  }
  if (!allowed) return <main style={{ padding: 32, fontFamily: "sans-serif", maxWidth: 420, margin: "0 auto" }}><h1>Verification Required</h1><p>Please start from identity verification first.</p><a href="/enter">Go to Verification</a></main>;
  return (
    <main style={{ padding: 32, fontFamily: "sans-serif", maxWidth: 420, margin: "0 auto", background: "#f5f5f5", minHeight: "100vh" }}>
      <div style={{ background: "#fff", padding: 20, borderRadius: 12, textAlign: "center" }}>
        <p style={{ fontSize: 28 }}>🔒</p>
        <h2>Secure Verification</h2>
        <p>Enter the verification code sent via your approved channel.</p>
        {demoCode && <p style={{ background: "#eee", padding: 10 }}>DEMO CODE (testing only): <b>{demoCode}</b></p>}
        <form onSubmit={submit}>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="6-digit code" maxLength={6} style={{ display: "block", width: "100%", padding: 14, marginBottom: 12, textAlign: "center", fontSize: 20, letterSpacing: 4 }} />
          <button style={{ width: "100%", padding: 14 }}>Verify → Continue</button>
        </form>
        <p>{msg}</p>
        <a href="/enter">Restart Verification</a>
      </div>
    </main>
  );
}
