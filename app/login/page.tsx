"use client";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !pass) {
      setMsg("Enter email + password");
      return;
    }
    localStorage.setItem("tooris_email", email);
    setMsg("Login saved. Opening Admin Portal...");
    setTimeout(() => {
      window.location.href = "/admin";
    }, 1000);
  }

  return (
    <main style={{ padding: 32, fontFamily: "sans-serif", maxWidth: 420, margin: "0 auto" }}>
      <h1>TOORIS Login</h1>
      <p>Founder / Super Administrator</p>
      <form onSubmit={submit}>
        <input
          placeholder="Founder Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", width: "100%", padding: 12, marginBottom: 12 }}
        />
        <input
          type="password"
          placeholder="Founder Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          style={{ display: "block", width: "100%", padding: 12, marginBottom: 12 }}
        />
        <button style={{ padding: "12px 20px", width: "100%" }}>Login as Founder</button>
      </form>
      <p>{msg}</p>
      <a href="/">Back to Home</a>
    </main>
  );
}
