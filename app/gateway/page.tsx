"use client";
import { useState } from "react";
export default function G() {
  const [c, setC] = useState("");
  const [m, setM] = useState("");
  const [gen, setGen] = useState("");
  const verify = async () => {
    const r = await fetch("/api/gateway/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: c }) });
    const j = await r.json();
    if (j.success) { setM("Access granted - Go to Register"); window.location.href = "/my-courses"; }
    else setM(j.msg || j.error || "Invalid code");
  };
  const generate = async () => {
    const r = await fetch("/api/gateway/generate", { method: "POST" });
    const j = await r.json();
    if (!j.success) { setM(j.error || "Generate failed - login as admin first"); setGen(""); return; }
    const code = j?.data?.code || j?.code || "";
    const exp = j?.data?.expiresAt || j?.expiresIn || "";
    setGen(code);
    setM(`CODE: ${code} | Valid ${exp}`);
    if (code) setC(code);
  };
  return (
    <main style={{ padding: 24, maxWidth: 480, margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>SACGUARDIAN GATEWAY</h1>
      <p>Enter the gateway code to continue.</p>
      <input value={c} onChange={e => setC(e.target.value)} placeholder="Enter code" style={{ width: "100%", padding: 12, fontSize: 18, marginBottom: 12 }} />
      <button onClick={verify} style={{ width: "100%", padding: 12, fontSize: 16, marginBottom: 8 }}>Verify</button>
      <button onClick={generate} style={{ width: "100%", padding: 12, fontSize: 16 }}>Generate Test Code</button>
      {gen && <p style={{ marginTop: 16, fontSize: 20, fontWeight: "bold" }}>Test Code: {gen}</p>}
      {m && <p style={{ marginTop: 12 }}>{m}</p>}
    </main>
  );
}
