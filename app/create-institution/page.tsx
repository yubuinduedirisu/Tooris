"use client";
import { useState, useEffect } from "react";
export default function CreateInst(){
  const [role,setRole]=useState("");
  const [name,setName]=useState("");
  const [list,setList]=useState<any[]>([]);
  useEffect(()=>{ setRole(localStorage.getItem("tooris_role")||""); setList(JSON.parse(localStorage.getItem("tooris_institutions")||"[]")); },[]);
  if(role!=="Institution Admin" && role!=="Super-Authority"){
    return (<main style={{padding:20,textAlign:"center",fontFamily:"system-ui"}}><h1>🚫 Only Institution Admin / Super can create institution</h1><p>Your role: {role}</p></main>);
  }
  return (<main style={{padding:20,maxWidth:480,margin:"0 auto",fontFamily:"system-ui"}}>
    <h1>Create Institution</h1>
    <input value={name} onChange={e=>setName(e.target.value)} placeholder="Institution Name" style={{width:"100%",padding:12,marginTop:12}} />
    <button onClick={()=>{ if(!name) return; const code="TOORIS-"+Math.floor(600000+Math.random()*900000); const n=[...list,{name,code,createdBy:localStorage.getItem("tooris_login")||"admin"}]; localStorage.setItem("tooris_institutions",JSON.stringify(n)); setList(n); alert("Created! Code: "+code+" - Share this code"); }} style={{width:"100%",padding:14,background:"#2563eb",color:"#fff",border:"none",borderRadius:12,marginTop:12}}>Create + Generate Code</button>
    <h2 style={{marginTop:24}}>Your Institutions</h2>
    {list.map((x: any, i: any) =>(<div key={i} style={{padding:12,background:"#f8fafc",borderRadius:8,marginTop:8}}><b>{x.name}</b><br/>Code: <b>{x.code}</b><br/><small>Share this code - without it no one can request to join</small></div>))}
  </main>);
}
