"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const [email, setEmail] = useState("admin@tooris.com");
  const [password, setPassword] = useState("admin123");
  const [institutionName, setInstitutionName] = useState("My University");
  const [mode, setMode] = useState<"login"|"register">("login");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setMsg("");
    try {
      const url = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const body: any = { email, password };
      if (mode === "register") body.institutionName = institutionName;
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setMsg(`✅ Success! ${data.user.email} Role: ${data.user.role}`);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setTimeout(() => router.push("/courses"), 1000);
    } catch (err: any) { setMsg("❌ " + err.message); } finally { setLoading(false); }
  }
  return (
    <div style={{ maxWidth: 380, margin: "40px auto", padding: 20, fontFamily: "system-ui" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Tooris — {mode === "login" ? "Login" : "Create Admin"}</h1>
      <p style={{ color: "#666", fontSize: 14 }}>Stage 2.1 Auth Test (Neon)</p>
      <div style={{ display: "flex", gap: 10, margin: "15px 0" }}>
        <button onClick={() => setMode("login")} style={{ flex: 1, padding: 10, background: mode==="login"?"black":"#eee", color: mode==="login"?"white":"black", border: 0, borderRadius: 8 }}>Login</button>
        <button onClick={() => setMode("register")} style={{ flex: 1, padding: 10, background: mode==="register"?"black":"#eee", color: mode==="register"?"white":"black", border: 0, borderRadius: 8 }}>Register</button>
      </div>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" type="email" required style={{ padding: 12, borderRadius: 8, border: "1px solid #ccc" }} />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" required style={{ padding: 12, borderRadius: 8, border: "1px solid #ccc" }} />
        {mode==="register" && <input value={institutionName} onChange={e=>setInstitutionName(e.target.value)} placeholder="Institution Name" style={{ padding: 12, borderRadius: 8, border: "1px solid #ccc" }} />}
        <button disabled={loading} style={{ padding: 12, background: "black", color: "white", borderRadius: 8, border: 0, fontWeight: 700 }}>{loading ? "Please wait..." : mode==="login" ? "Login" : "Create Account"}</button>
      </form>
      {msg && <div style={{ marginTop: 15, padding: 12, background: "#f5f5f5", borderRadius: 8, fontSize: 13 }}>{msg}</div>}
    </div>
  );
}
