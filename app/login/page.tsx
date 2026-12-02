"use client";
import { useState } from "react";
export default function Login(){
  const [email,setEmail]=useState(""); const [pass,setPass]=useState(""); const [msg,setMsg]=useState("");
  const submit=(e:any)=>{ e.preventDefault();
    // Founder login is checked on server in production. This page is the entry door.
    // For now, save role locally and go to Admin if email matches founder email set in Vercel.
    if(!email || !pass){ setMsg("Enter email + password"); return; }
    localStorage.setItem("tooris_email", email);
    setMsg("Login saved. If this email is your Founder email in Vercel, you can open Admin Portal.");
    setTimeout(()=>{ window.location.href="/admin"; }, 1000);
  };
  return <main style={{padding:32,fontFamily:"sans-serif",maxWidth:420,margin:"0 auto"}}><h1>TOORIS Login</h1><p>Founder / Super Administrator</p><form onSubmit={submit}><input placeholder="Founder Email" value={email}
