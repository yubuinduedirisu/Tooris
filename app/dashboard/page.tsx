"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
export default function Dashboard(){
  const [user,setUser]=useState<{id:string;email:string;role:string}|null>(null);
  const [msg,setMsg]=useState("Loading...");
  const router=useRouter();
  useEffect(()=>{
    fetch("/api/auth/me").then(async r=>{
      const j=await r.json().catch(()=>({}));
      if(!r.ok){ setMsg("Not logged in"); setTimeout(()=>router.push("/login"),800); return; }
      setUser(j.data?.user);
      setMsg("");
    });
  },[router]);
  if(msg) return <div style={{padding:20}}><h1>{msg}</h1><Link href="/login">→ Login</Link></div>;
  return (<div style={{padding:20,fontFamily:"sans-serif"}}>
    <h1>Welcome to Tooris ✅</h1>
    <p><b>Email:</b> {user?.email}</p>
    <p><b>Role:</b> {user?.role}</p>
    <p><b>ID:</b> {user?.id}</p>
    <Link href="/my-courses" style={{display:"block",marginTop:20}}>→ My Courses</Link>
    <Link href="/register" style={{display:"block",marginTop:10}}>→ Register</Link>
    <button onClick={async()=>{await fetch("/api/auth/logout",{method:"POST"});router.push("/login");}} style={{marginTop:20,padding:10}}>Logout</button>
  </div>);
}
