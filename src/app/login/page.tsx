"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
      const [msg, setMsg] = useState("");
        const router = useRouter();

          const handleLogin = async (e: any) => {
              e.preventDefault();
                  setMsg("Loading...");
                      try {
                            const res = await fetch("/api/auth/login", {
                                    method: "POST",
                                            headers: { "Content-Type": "application/json" },
                                                    body: JSON.stringify({ email, password }),
                                                          });
                                                                const data = await res.json();
                                                                      if (res.ok) {
                                                                              setMsg(`Success! ${data.email || email} Role: ${data.role}`);
                                                                                      localStorage.setItem("user", JSON.stringify(data));
                                                                                              setTimeout(() => router.push("/dashboard"), 1000);
                                                                                                    } else {
                                                                                                            setMsg(data.error || "Login failed");
                                                                                                                  }
                                                                                                                      } catch (err: any) {
                                                                                                                            setMsg("Error: " + err.message);
                                                                                                                                }
                                                                                                                                  };

                                                                                                                                    return (
                                                                                                                                        <div style={{ padding: 20, maxWidth: 400, margin: "auto" }}>
                                                                                                                                              <h1>Login</h1>
                                                                                                                                                    <form onSubmit={handleLogin}>
                                                                                                                                                            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" style={{ width: "100%", padding: 8, marginBottom: 10 }} />
                                                                                                                                                                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" style={{ width: "100%", padding: 8, marginBottom: 10 }} />
                                                                                                                                                                            <button type="submit" style={{ width: "100%", padding: 10 }}>Login</button>
                                                                                                                                                                                  </form>
                                                                                                                                                                                        <p>{msg}</p>
                                                                                                                                                                                            </div>
                                                                                                                                                                                              );
                                                                                                                                                                                              }