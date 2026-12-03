"use client";
import { useState, useEffect } from "react";
export default function Admin(){
  const [role,setRole]=useState("");
  const [list,setList]=useState<any[]>([]);
  const [audit,setAudit]=useState<any[]>([]);
  const [susp,setSusp]=useState<any[]>([]);
  const load=()=>{
    setRole(localStorage.getItem("tooris_role")||"");
    setList(JSON.parse(localStorage.getItem("tooris_pending")||"[]"));
    setAudit(JSON.parse(localStorage.getItem("tooris_audit")||"[]"));
    setSusp(JSON.parse(localStorage.getItem("tooris_suspended")||"[]"));
  };
  useEffect(()=>{load()},[]);
  const addAudit=(action:string,target:string)=>{
    const a=JSON.parse(localStorage.getItem("tooris_audit")||"[]");
    a.unshift({when:new Date().toLocaleString(),who:localStorage.getItem("tooris_login")||"admin",whoRole:role,action,target});
    localStorage.setItem("tooris_audit",JSON.stringify(a)); setAudit(a);
  };
  if(role!=="Institution Admin" && role!=="Super-Authority" && role!=="Higher-Authority" && role!=="Department Head"){
    return (<main style={{padding:20,fontFamily:"system-ui",textAlign:"center"}}><h1>🚫 Access Denied</h1><p>Only Admin / Dept Head / Higher / Super can approve.</p><p>Your role: {role}</p></main>);
  }
  return (<main style={{padding:16,maxWidth:640,margin:"0 auto",fontFamily:"system-ui"}}>
    <h1>Admin - Approve / Suspend</h1>
    <h2>Pending Requests ({list.length})</h2>
    {list.length===0 && <p>No pending.</p>}
    {list.map((u,i)=>(<div key={i} style={{background:"#fff",padding:16,borderRadius:12,marginTop:12,border:"1px solid #e2e8f0"}}><b>{u.login}</b><p>{u.role} - {u.institution}</p>
    <button onClick={()=>{const n=list.filter((_,j)=>j!==i); localStorage.setItem("tooris_pending",JSON.stringify(n)); setList(n); const mem=JSON.parse(localStorage.getItem("tooris_members")||"[]"); mem.push({login:u.login,institution:u.institution,role:u.role}); localStorage.setItem("tooris_members",JSON.stringify(mem)); addAudit("APPROVED",u.login+" as "+u.role); alert("Approved");}} style={{padding:10,background:"#16a34a",color:"#fff",border:"none",borderRadius:8,marginRight:8}}>Approve</button>
    <button onClick={()=>{const n=list.filter((_,j)=>j!==i); localStorage.setItem("tooris_pending",JSON.stringify(n)); setList(n); addAudit("REJECTED",u.login);}} style={{padding:10,background:"#dc2626",color:"#fff",border:"none",borderRadius:8}}>Reject</button></div>))}
    <h2 style={{marginTop:24}}>Suspend User</h2>
    <input id="suspInput" placeholder="Enter login to suspend" style={{width:"100%",padding:12,borderRadius:8,border:"1px solid #ddd"}} />
    <button onClick={()=>{const v=(document.getElementById("suspInput") as any).value; if(!v) return; const s=[...susp,v]; localStorage.setItem("tooris_suspended",JSON.stringify(s)); setSusp(s); addAudit("SUSPENDED",v); alert("Suspended "+v);}} style={{width:"100%",padding:12,background:"#111827",color:"#fff",border:"none",borderRadius:8,marginTop:8}}>Suspend</button>
    {susp.map((s,i)=>(<div key={i} style={{padding:10,background:"#fef2f2",borderRadius:8,marginTop:8}}>{s} - SUSPENDED <button onClick={()=>{const n=susp.filter((_,j)=>j!==i); localStorage.setItem("tooris_suspended",JSON.stringify(n)); setSusp(n); addAudit("UNSUSPENDED",s);}}>Restore</button></div>))}
    <h2 style={{marginTop:24}}>Audit Log - WHO Did WHAT</h2>
    {audit.length===0 && <p>No actions yet.</p>}
    {audit.map((a,i)=>(<div key={i} style={{fontSize:13,padding:8,borderBottom:"1px solid #eee"}}>{a.when} - <b>{a.who}</b> ({a.whoRole}) - {a.action} - {a.target}</div>))}
  </main>);
}
