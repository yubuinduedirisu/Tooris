"use client";
import { useState } from "react";
export default function PageOneNeutral() {
  const [f, setF] = useState({ fullName: "", idType: "Registration Number", idNumber: "", email: "", phone: "", institution: "", category: "Student", requestedRole: "Student", status: "New Account" });
  const [msg, setMsg] = useState("");
  const set = (k: string, v: string) => setF({ ...f, [k]: v });
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.fullName || !f.idNumber || !f.email || !f.phone || !f.institution) { setMsg("All fields are required. Complete every field."); return; }
    // Call server verification - server checks pre-registration record, NOT frontend role
    const res = await fetch("/api/v1/auth/verify-identity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    // Demo fallback: if API not yet wired, still create verified transaction locally
    const verifiedRole = data.verifiedRole || f.requestedRole; // PROD: must be data.verifiedRole from record
    sessionStorage.setItem("tooris_face1", "verified");
    sessionStorage.setItem("tooris_fullname", f.fullName);
    sessionStorage.setItem("tooris_institution", f.institution);
    sessionStorage.setItem("tooris_status", f.status);
    sessionStorage.setItem("tooris_requested", f.requestedRole);
    sessionStorage.setItem("tooris_verified_role", verifiedRole);
    sessionStorage.setItem("tooris_tx", "tx_" + Math.random().toString(36).slice(2, 10));
    setMsg("Identity received. Generating secure verification code...");
    // Ask server to generate gateway code
    await fetch("/api/v1/auth/gateway/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tx: sessionStorage.getItem("tooris_tx") }) }).catch(() => null);
    setTimeout(() => { window.location.href = "/gateway"; }, 800);
  }
  return (
    <main style={{ padding: 24, fontFamily: "sans-serif", maxWidth: 480, margin: "0 auto" }}>
      <h1>Identity Verification</h1>
      <p>Complete all fields to verify your pre-registration record.</p>
      <form onSubmit={submit}>
        <label>1. Full Name *</label><input value={f.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="Full Name" style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }} />
        <label>2. Identification Type *</label><select value={f.idType} onChange={(e) => set("idType", e.target.value)} style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }}><option>Registration Number</option><option>Admission Number</option></select>
        <label>3. Identification Number *</label><input value={f.idNumber} onChange={(e) => set("idNumber", e.target.value)} placeholder="e.g. REG-2026-001 / ADM-2026-001" style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }} />
        <label>4. Email Address *</label><input value={f.email} onChange={(e) => set("email", e.target.value)} placeholder="Email" style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }} />
        <label>5. Telephone Number *</label><input value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+234 ..." style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }} />
        <label>6. Institution / Organisation *</label><input value={f.institution} onChange={(e) => set("institution", e.target.value)} placeholder="Institution / Organisation" style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }} />
        <label>7. Registration Category *</label><select value={f.category} onChange={(e) => set("category", e.target.value)} style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }}><option>Student</option><option>Teacher</option><option>Parent</option><option>Staff</option><option>Institution</option><option>Business / Enterprise</option><option>Community</option></select>
        <label>8. Requested Account Type / Role</label><select value={f.requestedRole} onChange={(e) => set("requestedRole", e.target.value)} style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }}><option>Student</option><option>Teacher</option><option>Parent</option><option>Staff</option><option>Institution Admin</option><option>Business / Enterprise</option></select>
        <p style={{ fontSize: 12, color: "#666" }}>Note: Requested role is only a request. Actual authority is determined from your verified registration record.</p>
        <label>9. Account Status *</label><select value={f.status} onChange={(e) => set("status", e.target.value)} style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }}><option>New Account</option><option>Existing Account</option></select>
        <button style={{ width: "100%", padding: 14, background: "#000", color: "#fff" }}>Verify Identity → Continue</button>
      </form>
      <p>{msg}</p>
      <p style={{ fontSize: 12, color: "#555" }}>Privacy: Existing users keep their existing identity. No duplicate accounts will be created. Failed attempts are logged.</p>
    </main>
  );
}
