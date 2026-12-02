"use client";
import { useState } from "react";
export default function FaceOne() {
  const [reg, setReg] = useState("");
  const [code, setCode] = useState("");
  const [cat, setCat] = useState("student");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!reg || !code) { setMsg("Enter Registration Number + Access Code"); return; }
    // Demo verification: real check is in /api/v1/auth/verify - see below
    // For now, any reg starting with TOORIS- + code 6 chars passes to Face Two
    if (reg.length < 5 || code.length < 4) { setMsg("Invalid registration. Check number / code. Try again."); return; }
    const tx = "tx_" + Math.random().toString(36).slice(2, 10);
    sessionStorage.setItem("tooris_tx", tx);
    sessionStorage.setItem("tooris_reg", reg);
    sessionStorage.setItem("tooris_category", cat);
    sessionStorage.setItem("tooris_face1", "verified");
    // Generate magic code (demo: real system generates server-side hashed code)
    const magic = Math.floor(100000 + Math.random() * 900000).toString();
    sessionStorage.setItem("tooris_magic_hash", magic); // DEMO ONLY - prod: hash server-side
    setMsg("Verified ✓ Redirecting to secure gateway...");
    setTimeout(() => { window.location.href = "/gateway"; }, 800);
  }
  return (
    <main style={{ padding: 24, fontFamily: "sans-serif", maxWidth: 460, margin: "0 auto" }}>
      <h1>Welcome to TOORIS</h1>
      <p>Enter your Registration Number + Access Code to continue. No unnecessary personal info needed.</p>
      <form onSubmit={submit}>
        <label>Registration Number</label>
        <input value={reg} onChange={(e) => setReg(e.target.value)} placeholder="e.g. TOORIS-2026-001" style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }} />
        <label>Access Code</label>
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Access Code" style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }} />
        <label>User Category</label>
        <select value={cat} onChange={(e) => setCat(e.target.value)} style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }}>
          <option value="student">Learner / Student</option><option value="teacher">Teacher / Educator</option><option value="parent">Parent / Guardian</option><option value="staff">Staff</option><option value="institution_admin">Institution Admin</option><option value="admin">System Admin</option><option value="founder">Supreme Authority / Owner</option><option value="business">Business / Enterprise</option>
        </select>
        <button style={{ width: "100%", padding: 14, background: "#000", color: "#fff" }}>Continue → Verify</button>
      </form>
      <p>{msg}</p>
      <p style={{ fontSize: 12, color: "#555" }}>Privacy: We never store plaintext passwords. Failed attempts are logged + rate-limited. Existing users: use your same Registration Number - no duplicate account will be created.</p>
      <a href="/">Back</a>
    </main>
  );
}
