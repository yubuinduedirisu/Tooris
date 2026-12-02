"use client";
import { useState } from "react";
const ROLES = [
  { id: "founder", label: "Founder / Super Authority", icon: "👑", href: "/admin" },
  { id: "admin", label: "System Admin", icon: "🛡️", href: "/admin" },
  { id: "institution_admin", label: "Institution Admin", icon: "🏫", href: "/admin" },
  { id: "teacher", label: "Teacher", icon: "👩‍🏫", href: "/teacher" },
  { id: "student", label: "Student", icon: "🎓", href: "/dashboard" },
  { id: "parent", label: "Parent", icon: "👨‍👩‍👧", href: "/dashboard" },
  { id: "staff", label: "Staff", icon: "💼", href: "/staff" },
];
export default function Home() {
  const [open, setOpen] = useState(false);
  return (
    <main style={{ padding: 20, fontFamily: "sans-serif", maxWidth: 520, margin: "0 auto" }}>
      <h1 style={{ fontSize: 32 }}>TOORIS - All-in-One AI School Platform</h1>
      <p>Nigeria + Islamiyyah + International. AI Tutor, Digital Twin, Exams, Attendance, Fees, Admin.</p>

      {/* THE ONLY PORTAL - ONE DROPDOWN */}
      <div style={{ border: "2px solid #000", borderRadius: 12, overflow: "hidden", marginBottom: 16 }}>
        <button onClick={() => setOpen(!open)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#000", color: "#fff", padding: 16, fontSize: 18, fontWeight: 700, border: "none", cursor: "pointer" }}>
          <span>🛡️ Portal - Enter Gateway / Login</span>
          <span>{open ? "▲" : "▼"}</span>
        </button>
        {open && (
          <div style={{ background: "#fff" }}>
            {ROLES.map((r) => (
              <a key={r.id} href={`/login?role=${r.id}`} style={{ display: "flex", justifyContent: "space-between", padding: "14px 16px", borderBottom: "1px solid #eee", textDecoration: "none", color: "#000" }}>
                <span>{r.icon} {r.label}</span>
                <span>→</span>
              </a>
            ))}
          </div>
        )}
      </div>

      <h3>What TOORIS Does</h3>
      <p>AI Tutor with WhatsApp-style learning<br/>Digital Twin - tracks every student progress<br/>Curriculum - NERDC, WAEC, Islamiyyah<br/>Attendance, Exams, Grading, Reports<br/>Payments, Access Codes, Subscriptions</p>
      <p>About | Contact | Billing</p>
    </main>
  );
}
