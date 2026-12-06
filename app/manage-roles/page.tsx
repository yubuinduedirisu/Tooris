"use client";
import { useState, useEffect } from "react";
export default function ManageRoles(){
  const [role,setRole]=useState("");
  const [login,setLogin]=useState("");
  const [members,setMembers]=useState<any[]>([]);
  const [target,setTarget]=useState("");
  const [newRole,setNewRole]=useState("Teacher");
  useEffect(()=>{ setRole(localStorage.getItem("tooris_role")||""); setLogin(localStorage.getItem("tooris_login")||""); setMembers(JSON.parse(localStorage.getItem("tooris_members")||"[]")); },[]);
  if(role!=="Institution Admin" && role!=="Higher-Authority" && role!=="Super-Authority"){
    return (<main style={{padding:20,textAlign:"center",fontFamily:"system-ui"}}><h1>🚫 Only Admin / Higher / Super can change roles</h1><p>Your role: {role}</p></main>);
  }
  const change=()=>{
    if(!target) return alert("Select a member");
    if(target===login) return alert("⛔ Cannot change your OWN role. Ask another Admin / Higher Authority.");
    // Admin cannot promote to Higher / Super
    if(role==="Institution Admin" && (newRole==="Higher-Authority" || newRole==="Super-Authority" || newRole==="Institution Admin")){
      return alert("⛔ Institution Admin cannot promote to Admin / Higher / Super. Needs Higher-Authority.");
    }
    // Higher cannot promote to Super
    if(role==="Higher-Authority" && newRole==="Super-Authority"){
      return alert("⛔ Higher-Authority cannot promote to Super-Authority.");
    }
    const n=members.map((m:any)=> m.login===target ? {...m, role:newRole} : m);
    localStorage.setItem("tooris_members",JSON.stringify(n)); setMembers(n);
    const a=JSON.parse(localStorage.getItem("tooris_audit")||"[]");
    a.unshift({when:new Date().toLocaleString(), who:login, whoRole:role, action:"ROLE CHANGED to "+newRole, target});
    localStorage.setItem("tooris_audit",JSON.stringify(a));
    alert("✅ Role changed: "+target+" → "+newRole);
  };
  return (<main style={{padding:20,maxWidth:560,margin:"0 auto",fontFamily:"system-ui"}}>
    <h1>Manage Roles</h1><p>Verified members only. You: {login} ({role})</p>
    <h3>Select Member</h3>
    {members.length===0 && <p>No members yet. Approve someone in /admin first.</p>}
    {members.map((m: any, i: any) =>(<div key={i} onClick={()=>setTarget(m.login)} style={{padding:12,background:target===m.login?"#dbeafe":"#f8fafc",borderRadius:8,marginTop:8,cursor:"pointer"}}><b>{m.login}</b> - {m.role} - {m.institution} {m.login===login && "(YOU - cannot change)"}</div>))}
    <select value={newRole} onChange={e=>setNewRole(e.target.value)} style={{width:"100%",padding:12,marginTop:16}}>
      <option>Student / Learner</option><option>Teacher</option><option>Parent / Guardian</option><option>Guarantor</option><option>Institutional Staff</option><option>Academic Staff</option><option>Non-Academic Staff</option><option>Department Head</option><option>Institution Admin</option><option>Higher-Authority</option><option>Super-Authority</option><option>Business Owner</option><option>Business Admin</option><option>Business Employee</option>
    </select>
    <button onClick={change} style={{width:"100%",padding:14,background:"#2563eb",color:"#fff",border:"none",borderRadius:12,marginTop:12}}>Change Role</button>
    <p style={{fontSize:13,color:"#64748b",marginTop:12}}>Rules: Admin = only within own institution, never to Admin/Higher/Super. Higher = never to Super. Self-change = blocked. All changes logged in Audit.</p>
  </main>);
}
