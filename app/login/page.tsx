"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function Login(){
  const [email,setEmail]=useState("admin@tooris.edu");
  const [password,setPassword]=useState("ToorisAdmin123!");
  const [msg,setMsg]=useState("");
  const router=useRouter();
  async function doLogin(e: React.FormEvent){
    e.preventDefault();
    setMsg("Logging in...");
    try{
      const r=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
      const j=await r.json().catch(()=>({}));
      if(!r.ok){ setMsg("FAILED: "+(j.error||r.status)); return; }
      setMsg("SUCCESS! Going to dashboard...");
      setTimeout(()=>router.push("/dashboard"),500);
    }catch(err: unknown){ setMsg("NETWORK ERROR: "+(err instanceof Error ? err.message : 'NETWORK ERROR')+" - Is dev server still running?"); }
  }
  return (<div style={{padding:20,maxWidth:400,margin:"auto",fontFamily:"sans-serif"}}>
    <h1>Tooris Login - FIXED</h1>
    <form onSubmit={doLogin}>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" style={{display:"block",width:"100%",padding:12,marginBottom:10}} />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" style={{display:"block",width:"100%",padding:12,marginBottom:10}} />
      <button style={{width:"100%",padding:12}}>Login</button>
    </form>
    <p style={{color:"red",marginTop:10}}>{msg}</p>
    <p style={{fontSize:12}}>Email: admin@tooris.edu<br/>Pass: ToorisAdmin123!</p>
  </div>);
}
