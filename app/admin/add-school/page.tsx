"use client";
import { useState } from "react";
export default function AddSchool() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  function add() {
    if (!name || !code) { setMsg("Enter School Name + Code"); return; }
    const saved = JSON.parse(localStorage.getItem("TOORIS_SCHOOLS") || "{}");
    saved[code] = { name, owner: "Mamerika" };
    localStorage.setItem("TOORIS_SCHOOLS", JSON.stringify(saved));
    setMsg(`Added: ${name} - Code: ${code}`);
    setName(""); setCode("");
  }
  return (
    <div style={{padding:20}}>
      <h1>TOORIS - Add New School</h1>
      <p>Owner: Mamerika ONLY</p>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="School Name" /><br/><br/>
      <input value={code} onChange={e=>setCode(e.target.value)} placeholder="New School Code" /><br/><br/>
      <button onClick={add}>ADD SCHOOL</button>
      <p>{msg}</p>
    </div>
  );
}
