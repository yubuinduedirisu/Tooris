"use client";
import { useState, useEffect } from "react";
const ROLES = [
  { id: "founder", label: "Founder / Super Authority", icon: "👑", href: "/admin" },
  { id: "admin", label: "System Admin", icon: "🛡️", href: "/admin" },
  { id: "institution_admin", label: "Institution Admin", icon: "🏫", href: "/admin" },
  { id: "teacher", label: "Teacher", icon: "👩‍🏫", href: "/teacher" },
  { id: "student", label: "Student", icon: "🎓", href: "/dashboard" },
  { id: "parent", label: "Parent", icon: "👨‍👩‍👧", href: "/dashboard" },
  { id: "staff", label: "Staff", icon: "💼", href: "/staff" },
];
export default function FaceThree() {
  const [open, setOpen] = useState(false);
  const [gated, setGated] = useState(true);
  useEffect(() => { if (sessionStorage.getItem("tooris_face2") === "verified") setGated(false); }, []);
  if (gated) return (
    <main style={{ padding: 24, fontFamily: "sans-serif", maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
      <h1>TOORIS</h1><p>Secure entry required.</p>
      <a href="/enter" style={{ display: "block", background: "#000", color: "#fff", padding: 14, borderRadius: 8, textDecoration: "none" }}>Start Verification → Face One</a>
      <p style={{ fontSize: 12, color: "#666" }}>Direct navigation cannot bypass Face One + Face Two.</p>
    </main>
  );
  return (
    <main style={{ padding: 20, fontFamily: "sans-serif", maxWidth: 520, margin: "0 auto" }}>
      <h1>TOORIS - All-in-One AI School Platform</h1>
      <p>Welcome. Choose how to continue:</p>
      <a href="/login?role=student" style={{ display: "block", background: "#000", color: "#fff", padding: 14, borderRadius: 8, textAlign: "center", textDecoration: "none", marginBottom: 8 }}>1. CREATE A NEW ACCOUNT</a>
      <a href="/login" style={{ display: "block", border: "1px solid #000", padding: 14, borderRadius: 8, textAlign: "center", textDecoration: "none", color: "#000", marginBottom: 8 }}>2. CONTINUE WITH AN EXISTING ACCOUNT</a>
      <a href="/dashboard" style={{ display: "block", border: "1px solid #000", padding: 14, borderRadius: 8, textAlign: "center", textDecoration: "none", color: "#000", marginBottom: 8 }}>3. SELECT AN INSTITUTION</a>
      <a href="/login?role=business" style={{ display: "block", border: "1px solid #000", padding: 14, borderRadius: 8, textAlign: "center", textDecoration: "none", color: "#000", marginBottom: 16 }}>4. MARKET AND ENTERPRISE PORTAL</a>
      <div style={{ border: "2px solid #000", borderRadius: 12, overflow: "hidden" }}>
        <button onClick={() => setOpen(!open)} style={{ width: "100%", display: "flex", justifyContent: "space-between", background: "#000", color: "#fff", padding: 16, fontSize: 18, fontWeight: 700, border: "none", cursor: "pointer" }}><span>🛡️ Portal - Account Access</span><span>{open ? "▲" : "▼"}</span></button>
        {open && <div>{ROLES.map((r) => <a key={r.id} href={`/login?role=${r.id}`} style={{ display: "flex", justifyContent: "space-between", padding: "14px 16px", borderBottom: "1px solid #eee", textDecoration: "none", color: "#000" }}><span>{r.icon} {r.label}</span><span>→</span></a>)}</div>}
      </div>
      <p style={{ fontSize: 12, color: "#555", marginTop: 16 }}>Security: SACGUADRISS • Ordinary: 1hr inactivity • Admin: 30min • Re-auth: 72hrs • Landing freshness: 2hrs • User landing: 5hrs</p>
    </main>
  );
}
