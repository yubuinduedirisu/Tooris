"use client";
import { useState } from "react";

export default function EnrollButton({ courseId, userId }: { courseId: string, userId: string }) {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  
  async function enroll() {
    setLoading(true);
    const res = await fetch("/api/enroll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, courseId }),
    });
    const data = await res.json();
    setMsg(data.message || data.error);
    setLoading(false);
    if (res.ok) {
      window.location.href = "/my-courses";
    }
  }
  
  return (
    <div>
      <button onClick={enroll} disabled={loading} 
        style={{ background: "blue", color: "white", padding: "10px 20px", borderRadius: "5px", cursor: "pointer" }}>
        {loading ? "Enrolling..." : "Enroll Now"}
      </button>
      {msg && <p style={{marginTop:10}}>{msg}</p>}
    </div>
  );
}
