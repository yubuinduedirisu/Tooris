"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
function LoginForm() {
  const params = useSearchParams();
  const role = params.get("role") || "founder";
  const labels: any = { founder: "Founder / Super Authority", admin: "System Admin", institution_admin: "Institution Admin", teacher: "Teacher", student: "Student", parent: "Parent", staff: "Staff" };
  const label = labels[role] || "Founder / Super Authority";
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  const dest = role === "student" || role === "parent" ? "/dashboard" : role === "teacher" ? "/teacher" : role === "staff" ? "/staff" : "/admin";
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !pass) { setMsg("Enter email + password"); return; }
    localStorage.setItem("tooris_email", email);
    localStorage.setItem("tooris_role", role);
    setMsg(`Login saved as ${label}. Opening...`);
    setTimeout(() => { window.location.href = dest; }, 800);
  }
  return (
    <main style={{ padding: 32, fontFamily: "sans-serif", maxWidth: 420, margin: "0 auto" }}>
      <h1>TOORIS Login</h1>
      <p>Login as {label}</p>
      <form onSubmit={submit}>
        <input placeholder={`${label} Email`} value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: "block", width: "100%", padding: 12, marginBottom: 12 }} />
        <input type="password" placeholder={`${label} Password`} value={pass} onChange={(e) => setPass(e.target.value)} style={{ display: "block", width: "100%", padding: 12, marginBottom: 12 }} />
        <button style={{ padding: "12px 20px", width: "100%" }}>Login as {label}</button>
      </form>
      <p>{msg}</p>
      <a href="/">← Back to Home</a>
    </main>
  );
}
export default function Login() { return <Suspense><LoginForm /></Suspense>; }
