"use client";
import { useState } from "react";
export default function RequestRole(){
  const [role,setRole]=useState("Teacher");
  const [inst,setInst]=useState("");
  const [code,setCode]=useState("");
  const submit=()=>{
    const insts=JSON.parse(localStorage.getItem("tooris_institutions")||"[]");
    const found=insts.find((x:any)=>x.name.toLowerCase()===inst.toLowerCase() && x.code===code.trim().toUpperCase());
    if(!found){ alert("⛔ Invalid Institution Code. Ask your Institution Admin for the real TOORIS-XXXXXX code."); return; }
    const login=localStorage.getItem("tooris_login")||"user";
    const p=JSON.parse(localStorage.getItem("tooris_pending")||"[]");
    p.push({login,role,institution:inst,code});
    localStorage.setItem("tooris_pending",JSON.stringify(p));
    localStorage.setItem("tooris_status","Pending Approval");
    localStorage.setItem("tooris_role",role);
    alert("✅ Request sent - Pending Admin Approval");
    window.location.href="/dashboard";
  };
  return (<main style={{padding:20,maxWidth:480,margin:"0 auto",fontFamily:"system-ui"}}>
    <h1>Request Higher Role</h1><p>Teacher / Staff / Admin cannot self-assign. Needs Institution Code + Admin Approval.</p>
    <select value={role} onChange={e=>setRole(e.target.value)} style={{width:"100%",padding:12,marginTop:12}}><option>Teacher</option><option>Institutional Staff</option><option>Academic Staff</option><option>Non-Academic Staff</option><option>Department Head</option><option>Institution Admin</option><option>Higher-Authority</option></select>
    <input value={inst} onChange={e=>setInst(e.target.value)} placeholder="Institution Name - exact name" style={{width:"100%",padding:12,marginTop:12}} />
    <input value={code} onChange={e=>setCode(e.target.value)} placeholder="Institution Code e.g. TOORIS-123456" style={{width:"100%",padding:12,marginTop:12}} />
    <button onClick={submit} style={{width:"100%",padding:14,background:"#2563eb",color:"#fff",border:"none",borderRadius:12,marginTop:12}}>Send Request</button>
  </main>);
}
