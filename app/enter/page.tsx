"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function Enter() {
  const [code, setCode] = useState("");
  const [role, setRole] = useState("student");
  const router = useRouter();
  function go() {
    if (!code) { alert("Enter Institution Code"); return; }
    router.push(`/dashboard/${role}?code=${code}`);
  }
  return (
    <div style={{padding:20}}>
      <h1>TOORIS - Enter</h1>
      <p>Owner: Mamerika</p>
      <input value={code} onChange={e=>setCode(e.target.value)} placeholder="Institution Code e.g 1F2n3s4b5b6" /><br/><br/>
      <select value={role} onChange={e=>setRole(e.target.value)}>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
        <option value="parent">Parent</option>
        <option value="admin">Admin</option>
      </select><br/><br/>
      <button onClick={go}>CONTINUE TO ACCOUNT</button>
    </div>
  );
}
