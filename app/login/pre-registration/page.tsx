// FACE ONE - NEUTRAL REGISTRATION - NO TOORIS NAME / BRANDING / SERVICES
"use client";
import { useState } from "react";
export default function PreRegistration() {
  const [idType, setIdType] = useState("registration");
  const [idNumber, setIdNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [institution, setInstitution] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [mode, setMode] = useState("new");
  async function submit(e: any) {
    e.preventDefault();
    const res = await fetch("/api/gateway/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idType, idNumber, fullName, institution, contact, email, mode }) });
    const data = await res.json();
    if (data.success) window.location.href = "/gateway";
    else alert(data.error || "Verification failed - check pre-registration record");
  }
  return (<main style={{ maxWidth: 480, margin: "40px auto", padding: 20 }}>
    <h1>Registration Entry</h1><p>Please enter your verified registration information to continue.</p>
    <div><button onClick={() => setMode("new")}>New Account</button> <button onClick={() => setMode("existing")}>Existing Account - Continue</button></div>
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
      <label>Identification Type<select value={idType} onChange={e => setIdType(e.target.value)}><option value="registration">Registration Number</option><option value="admission">Admission Number</option></select></label>
      <input required placeholder="Registration / Admission Number" value={idNumber} onChange={e => setIdNumber(e.target.value)} />
      <input required placeholder="Full Name" value={fullName} onChange={e => setFullName(e.target.value)} />
      <input required placeholder="Institution" value={institution} onChange={e => setInstitution(e.target.value)} />
      <input required placeholder="Contact / WhatsApp" value={contact} onChange={e => setContact(e.target.value)} />
      <input placeholder="Email (optional)" value={email} onChange={e => setEmail(e.target.value)} />
      <button type="submit">Verify & Continue to Gateway</button>
    </form><p style={{ fontSize: 12 }}>Backend will verify against pre-registration record. Interface submission alone is not proof of identity.</p>
  </main>);
}
