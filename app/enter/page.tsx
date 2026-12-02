"use client";
import { useState } from "react";
export default function PageOneNeutral() {
  const [f, setF] = useState({ fullName: "", idType: "Registration Number", idNumber: "", email: "", phone: "", institution: "", category: "Student", requestedRole: "Student", status: "New Account", dob: "", gender: "", marital: "Single", guardianName: "", guardianPhone: "", guardianConsent: false, husbandName: "", husbandPhone: "", husbandConsent: false, hasGuarantor: "No", guarantorName: "", guarantorPhone: "", address: "" });
  const [msg, setMsg] = useState("");
  const set = (k: string, v: any) => setF({ ...f, [k]: v });
  function calcAge(dob: string) { if (!dob) return 0; const b = new Date(dob); const now = new Date(); let age = now.getFullYear() - b.getFullYear(); if (now.getMonth() < b.getMonth() || (now.getMonth() === b.getMonth() && now.getDate() < b.getDate())) age--; return age; }
  const age = calcAge(f.dob);
  const needsGuardian = f.dob !== "" && age < 15;
  const needsHusband = f.gender === "Woman / Female" && f.marital === "Married";
  const needsGuarantor = f.hasGuarantor === "Yes";
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.fullName || !f.idNumber || !f.email || !f.phone || !f.institution || !f.dob || !f.gender) { setMsg("All required fields must be completed - Address is optional."); return; }
    if (needsGuardian && (!f.guardianName || !f.guardianPhone || !f.guardianConsent)) { setMsg("Age below 15: Guardian Permission REQUIRED."); return; }
    if (needsHusband && (!f.husbandName || !f.husbandPhone || !f.husbandConsent)) { setMsg("Husband's Consent REQUIRED."); return; }
    if (needsGuarantor && (!f.guarantorName || !f.guarantorPhone)) { setMsg("Guarantor Name + Phone REQUIRED."); return; }
    const res = await fetch("/api/v1/auth/verify-identity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, age, needsGuardian, needsHusband }) }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    sessionStorage.setItem("tooris_face1", "verified"); sessionStorage.setItem("tooris_fullname", f.fullName); sessionStorage.setItem("tooris_institution", f.institution); sessionStorage.setItem("tooris_status", f.status); sessionStorage.setItem("tooris_age", String(age)); sessionStorage.setItem("tooris_gender", f.gender); sessionStorage.setItem("tooris_address", f.address || ""); sessionStorage.setItem("tooris_verified_role", data.verifiedRole || f.requestedRole); sessionStorage.setItem("tooris_tx", "tx_" + Math.random().toString(36).slice(2, 10));
    setMsg("Identity received. Generating secure verification code...");
    await fetch("/api/v1/auth/gateway/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tx: sessionStorage.getItem("tooris_tx") }) }).catch(() => null);
    setTimeout(() => { window.location.href = "/gateway"; }, 800);
  }
  return (
    <main style={{ padding: 24, fontFamily: "sans-serif", maxWidth: 480, margin: "0 auto" }}>
      <h1>Identity Verification</h1><p>Complete all required fields (*) to verify your pre-registration record. Address is optional.</p>
      <form onSubmit={submit}>
        <label>1. Full Name *</label><input value={f.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="Full Name" style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }} />
        <label>2. Identification Type *</label><select value={f.idType} onChange={(e) => set("idType", e.target.value)} style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }}><option>Registration Number</option><option>Admission Number</option></select>
        <label>3. Identification Number *</label><input value={f.idNumber} onChange={(e) => set("idNumber", e.target.value)} placeholder="e.g. REG-2026-001 / ADM-2026-001" style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }} />
        <label>4. Email Address *</label><input value={f.email} onChange={(e) => set("email", e.target.value)} placeholder="Email" style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }} />
        <label>5. Telephone Number *</label><input value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+234 ..." style={{ display: "block", width: "100%", padding: 12, margin: "6px 0 12px" }} />
        <label>6. Institution / Organisation *</label><input value={f.institution} onChange={(e) => set("institution", e.target.value)} placeholder="Institution / Organisation" style={{ display: "block", width: "100%", padding: 

