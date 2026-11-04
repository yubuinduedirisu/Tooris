"use client";
import { useEffect, useState } from "react";
export default function Dashboard(){
 const [user,setUser]=useState<any>(null);
 useEffect(()=>{
  const c=document.cookie.split(";").find(x=>x.includes("tooris_user"));
  if(c){ try{ const v=decodeURIComponent(c.split("=")[1]); setUser(JSON.parse(v)); }catch{} }
 },[]);
 if(!user) return <div style={{padding:20}}>Loading... <a href="/login">Login</a></div>;
 const role=user.role;
 return (
  <div style={{padding:20}}>
   <h1>Welcome {user.email}</h1>
   <p>Role: <b>{role}</b></p>
   <div style={{display:"grid",gap:10,marginTop:20}}>
    {role==="SUPREME_AUTHORITY" && <a href="/compliance" style={{padding:15,background:"#111",color:"#fff"}}>→ /compliance (Audit Log - F4)</a>}
    <a href="/gateway" style={{padding:15,background:"#eee"}}>→ /gateway (F1)</a>
    <a href="/guardian" style={{padding:15,background:"#eee"}}>→ /guardian</a>
    <a href="/first-board" style={{padding:15,background:"#eee"}}>→ /first-board</a>
    <a href="/courses" style={{padding:15,background:"#eee"}}>→ /courses</a>
    <a href="/consent" style={{padding:15,background:"#eee"}}>→ /consent</a>
   </div>
  </div>
 )
}
