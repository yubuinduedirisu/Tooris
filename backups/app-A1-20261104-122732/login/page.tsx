"use client";
import { useState } from "react";
export default function LoginPage(){
 const [email,setEmail]=useState("toorisadmin@gmail.com");
 const [password,setPassword]=useState("Tooris@123");
 const [msg,setMsg]=useState("");
 const login=async()=>{
  setMsg("Logging in...");
  const res=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
  const data=await res.json();
  if(data.ok){ setMsg("Login OK! Role: "+data.user.role); window.location.href="/"; }
  else{ setMsg(data.msg); }
 };
 return (
  <div style={{padding:20,maxWidth:400,margin:"auto"}}>
   <h2>Tooris Login - FIXED</h2>
   <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:"100%",padding:8,margin:"5px 0"}}/>
   <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:"100%",padding:8,margin:"5px 0"}}/>
   <button onClick={login} style={{width:"100%",padding:10}}>Login</button>
   <p>{msg}</p>
  </div>
 )
}
