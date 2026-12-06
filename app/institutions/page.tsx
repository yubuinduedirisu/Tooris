"use client";
import { useState, useEffect } from "react";
export default function Institutions(){
  const [list,setList]=useState<any[]>([]);
  const [role,setRole]=useState("");
  const [login,setLogin]=useState("");
  const [members,setMembers]=useState<any[]>([]);
  useEffect(()=>{ setList(JSON.parse(localStorage.getItem("tooris_institutions")||"[]")); setRole(localStorage.getItem("tooris_role")||""); setLogin(localStorage.getItem("tooris_login")||""); setMembers(JSON.parse(localStorage.getItem("tooris_members")||"[]")); },[]);
  const canEnter=(name:string)=>{
    if(role==="Super-Authority") return true;
    if(role==="Institution Admin") return true;
    return members.some((m:any)=>m.login===login && m.institution===name);
  };
  return (<main style={{padding:20,maxWidth:640,margin:"0 auto",fontFamily:"system-ui"}}>
    <h1>Institution Directory</h1><p>All verified members can SEE this. Only verified members can ENTER.</p>
    {list.length===0 && <p>No institutions yet. Admin: create one at /create-institution</p>}
    {list.map((x: any, i: any) =>(<div key={i} style={{background:"#fff",padding:16,borderRadius:12,marginTop:12,border:"1px solid #e2e8f0"}}>
      <b>{x.name}</b><p style={{color:"#64748b",fontSize:13}}>Public info only - Code hidden</p>
      {canEnter(x.name) ? <button onClick={()=>alert("✅ Entering "+x.name)} style={{padding:10,background:"#16a34a",color:"#fff",border:"none",borderRadius:8}}>Enter Institution</button>
      : <div><button onClick={()=>window.location.href="/request-role"} style={{padding:10,background:"#2563eb",color:"#fff",border:"none",borderRadius:8,marginRight:8}}>Request to Join</button><span style={{fontSize:13,color:"#dc2626"}}>👁️ View Only - Not a member</span></div>}
    </div>))}
    <h2 style={{marginTop:24}}>Marketplace / Business - Same Rule</h2>
    <div style={{padding:16,background:"#f8fafc",borderRadius:12}}><b>Demo Business Listing</b><p>Anyone can view. Only owner / authorised personnel can manage.</p><button onClick={()=>{ if(role==="Business Owner"||role==="Business Admin") alert("✅ Managing business"); else alert("👁️ View Only - You are not authorised to manage this business"); }} style={{padding:10,background:"#111827",color:"#fff",border:"none",borderRadius:8}}>Manage Business</button></div>
  </main>);
}
