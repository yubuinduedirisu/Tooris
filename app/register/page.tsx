"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
      const [role, setRole] = useState("STUDENT");
        const [accessCode, setAccessCode] = useState("");
          const [m, setM] = useState("");
            const router = useRouter();

              async function doReg(e: React.FormEvent) {
                  e.preventDefault();
                      setM("Registering...");
                          const r = await fetch("/api/auth/register", {
                                method: "POST",
                                      headers: { "Content-Type": "application/json" },
                                            body: JSON.stringify({ email, password, role, accessCode }),
                                                });
                                                    const j = await r.json().catch(() => ({}));
                                                        if (!r.ok) {
                                                              setM("FAILED: " + (j.error || "Register failed"));
                                                                    return;
                                                                        }
                                                                            setM("SUCCESS! Go to Login...");
                                                                                setTimeout(() => router.push("/login"), 1000);
                                                                                  }

                                                                                    return (
                                                                                        <div style={{ padding: 20, maxWidth: 400, margin: "0 auto" }}>
                                                                                              <h1>Register - Tooris</h1>
                                                                                                    <form onSubmit={doReg} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                                                                                            <input
                                                                                                                      value={email}
                                                                                                                                onChange={(e) => setEmail(e.target.value)}
                                                                                                                                          placeholder="Email"
                                                                                                                                                    required
                                                                                                                                                              style={{ padding: 10 }}
                                                                                                                                                                      />
                                                                                                                                                                              <input
                                                                                                                                                                                        type="password"
                                                                                                                                                                                                  value={password}
                                                                                                                                                                                                            onChange={(e) => setPassword(e.target.value)}
                                                                                                                                                                                                                      placeholder="Password"
                                                                                                                                                                                                                                required
                                                                                                                                                                                                                                          style={{ padding: 10 }}
                                                                                                                                                                                                                                                  />
                                                                                                                                                                                                                                                          <select value={role} onChange={(e) => setRole(e.target.value)} style={{ padding: 10 }}>
                                                                                                                                                                                                                                                                    <option>STUDENT</option>
                                                                                                                                                                                                                                                                              <option>TEACHER</option>
                                                                                                                                                                                                                                                                                      </select>
                                                                                                                                                                                                                                                                                              <input
                                                                                                                                                                                                                                                                                                        value={accessCode}
                                                                                                                                                                                                                                                                                                                  onChange={(e) => setAccessCode(e.target.value)}
                                                                                                                                                                                                                                                                                                                            placeholder="Access Code - from Admin"
                                                                                                                                                                                                                                                                                                                                      required
                                                                                                                                                                                                                                                                                                                                                style={{ padding: 10, border: "2px solid #2563eb", fontWeight: "bold" }}
                                                                                                                                                                                                                                                                                                                                                        />
                                                                                                                                                                                                                                                                                                                                                                <button type="submit" style={{ padding: 12, background: "#2563eb", color: "white", border: "none", cursor: "pointer" }}>
                                                                                                                                                                                                                                                                                                                                                                          Register
                                                                                                                                                                                                                                                                                                                                                                                  </button>
                                                                                                                                                                                                                                                                                                                                                                                        </form>
                                                                                                                                                                                                                                                                                                                                                                                              {m && <p style={{ marginTop: 10 }}>{m}</p>}
                                                                                                                                                                                                                                                                                                                                                                                                    <p style={{ marginTop: 10, fontSize: 13, color: "#666" }}>
                                                                                                                                                                                                                                                                                                                                                                                                            Need an Access Code? Ask your school admin.
                                                                                                                                                                                                                                                                                                                                                                                                                  </p>
                                                                                                                                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                                                                                                                                        );
                                                                                                                                                                                                                                                                                                                                                                                                                        }