"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function Register(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [role,setRole]=useState("STUDENT");
  const [m,setM]=useState("");
  const router=useRouter();
  async function doReg(e:any){
    e.preventDefault(); setM("Registering...");
    const r=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password,role})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok){ setM("FAILED: "+(j.error||r.status)); return; }
    setM("SUCCESS! Go to Login...");
    setTimeout(()=>router.push("/login"),800);
  }
  return (<div style={{padding:20,maxWidth:400,margin:"auto",fontFamily:"sans-serif"}}>
    <h1>Register - Tooris</h1>
    <form onSubmit={doReg}>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" style={{display:"block",width:"100%",padding:12,marginBottom:10}} />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password min 6" style={{display:"block",width:"100%",padding:12,marginBottom:10}} />
      <select value={role} onChange={e=>setRole(e.target.value)} style={{display:"block",width:"100%",padding:12,marginBottom:10}}>
        <option>STUDENT</option>
        <option>TEACHER</option>
        <option>FOUNDER</option>
        <option>SECURITY_AGENT</option>
        <option>SUPREME_AUTHORITY</option>
        <option>ADMIN</option>
      </select>
      <button style={{width:"100%",padding:12,background:"black",color:"white"}}>Register</button>
    </form>
    <p style={{color:"red"}}>{m}</p>
    <a href="/login">Already have account? Login</a>
  </div>);
}
