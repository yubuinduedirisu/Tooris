"use client";
import { useEffect, useState } from "react";
export default function Gateway(){
const [code,setCode]=useState(""); const [target,setTarget]=useState(0); const [msg,setMsg]=useState(""); const [showPop,setShowPop]=useState(false); const [typed,setTyped]=useState(""); const [popErr,setPopErr]=useState(""); const [left,setLeft]=useState(1800); const [expiry,setExpiry]=useState(0); const [passed,setPassed]=useState(false);
const posters=[
{title:"Gombe Football League Finals This Weekend",tag:"Sports News"},
{title:"New Market Opens in Gombe Town",tag:"Local News"},
{title:"Rain Expected in Gombe This Week",tag:"Weather"},
{title:"University Admission List Released",tag:"Education"},
{title:"Youth Talent Show - Auditions Open",tag:"Entertainment"},
{title:"Health Centre Free Checkup Saturday",tag:"Health"},
{title:"Farmers Market - Fresh Produce Daily",tag:"Market"},
{title:"Road Safety Campaign Starts Monday",tag:"Public Notice"},
{title:"Library Reading Week for Students",tag:"Education"},
{title:"Community Football Training",tag:"Sports"},
{title:"Job Fair - 50 Companies Attending",tag:"Jobs"},
{title:"Cultural Festival - Music and Dance",tag:"Culture"},
];
const gen6=()=>Math.floor(100000+Math.random()*900000).toString();
useEffect(()=>{ setCode(gen6()); setTarget(Math.floor(Math.random()*posters.length)); setExpiry(Date.now()+30*60*1000); },[]);
useEffect(()=>{ const t=setInterval(()=>{ if(!expiry) return; const s=Math.max(0,Math.floor((expiry-Date.now())/1000)); setLeft(s); if(s<=0){ setCode(gen6()); setExpiry(Date.now()+30*60*1000); } },1000); return ()=>clearInterval(t); },[expiry]);
const pick=(i:number)=>{ if(i===target){ setShowPop(true); setPopErr(""); setTyped(""); } else { setMsg("Wrong poster. Read directive again."); } };
// FIX: clear Wrong code as soon as you type again
const onType=(v:string)=>{ setTyped(v.replace(/[^0-9]/g,"").slice(0,6)); setPopErr(""); };
const checkCode=()=>{ if(typed.trim()===code){ setPassed(true); setShowPop(false); } else { setPopErr("Wrong code. Code is "+code+" - check top. Try again."); } };
const mm=Math.floor(left/60); const ss=left%60;
// NO NAVIGATION - Landing shows here, so NO 404 ever
if(passed) return <main style={{padding:16,maxWidth:640,margin:"0 auto",fontFamily:"system-ui",background:"#eef2f7",minHeight:"100vh"}}><div style={{background:"#0f172a",borderRadius:20,padding:20,color:"#fff"}}><h1 style={{fontSize:26,fontWeight:900,margin:0}}>TOORIS</h1><p style={{fontSize:13,opacity:0.8}}>Official Landing Page - General Market for Publishing. You passed Main Entrance.</p><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:14}}><a href="/register" style={{display:"block",textAlign:"center",padding:14,borderRadius:14,fontWeight:800,textDecoration:"none",color:"#fff",background:"#16a34a"}}>CREATE NEW ACCOUNT</a><a href="/login" style={{display:"block",textAlign:"center",padding:14,borderRadius:14,fontWeight:800,textDecoration:"none",color:"#fff",background:"#2563eb"}}>CONTINUE TO ACCOUNT</a></div></div><div style={{background:"#fff",borderRadius:16,padding:16,border:"1px solid #e2e8f0",marginTop:14}}><h2 style={{fontSize:16,fontWeight:900,margin:0}}>Institution Selection</h2><p>Gombe State University • FCE Gombe • Gombe Secondary School</p></div><div style={{background:"#fff",borderRadius:16,padding:16,border:"1px solid #e2e8f0",marginTop:14}}><h2 style={{fontSize:16,fontWeight:900,margin:0}}>Market / Enterprise Portal</h2><p>Publish Article / Advert / Announcement</p></div><div style={{background:"#fff",borderRadius:16,padding:16,border:"1px solid #e2e8f0",marginTop:14}}><h2 style={{fontSize:16,fontWeight:900,margin:0}}>Published on Google & Other Websites</h2><p>Anything published on Google and other websites appears here.</p></div></main>;
return <main style={{padding:16,maxWidth:520,margin:"0 auto",fontFamily:"system-ui",background:"#eef2f7",minHeight:"100vh"}}><div style={{background:"#fff",borderRadius:20,padding:18,marginTop:16}}>
<h1 style={{fontSize:20,fontWeight:900,margin:0}}>Main Entrance - Gate 2</h1>
<p style={{fontSize:13}}>Verification Code: <b style={{fontSize:24,letterSpacing:3}}>{code || "......"}</b> <span style={{color:"#dc2626",fontWeight:700}}>Expires in {mm}:{ss<10?"0"+ss:ss}</span></p>
<p style={{fontSize:13,background:"#f8fafc",padding:12,borderRadius:12}}>Directive: Find and tap <b>"{posters[target]?.title}"</b></p>
<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>{posters.map((p,i)=><button key={i} onClick={()=>pick(i)} style={{padding:14,borderRadius:14,border:"1px solid #e2e8f0",background:"#fff",textAlign:"left"}}><div style={{fontSize:10,fontWeight:800,color:"#2563eb"}}>{p.tag}</div><div style={{fontSize:13,fontWeight:700}}>{p.title}</div></button>)}</div>
{msg && <p style={{fontSize:13,fontWeight:700,color:"#dc2626"}}>{msg}</p>}
{showPop && <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,zIndex:50}}><div style={{background:"#fff",borderRadius:20,padding:20,width:"100%",maxWidth:380}}><h2 style={{fontSize:18,fontWeight:900,margin:0}}>Enter Verification Code</h2><p style={{fontSize:13}}>Code is: <b style={{fontSize:20,letterSpacing:3}}>{code}</b> — Expires in {mm}:{ss<10?"0"+ss:ss}</p><input value={typed} onChange={e=>onType(e.target.value)} placeholder="Enter 6-digit code" inputMode="numeric" maxLength={6} style={{width:"100%",padding:14,border:"1.5px solid #e2e8f0",borderRadius:14,fontSize:20,letterSpacing:4,textAlign:"center"}}/>{popErr && <p style={{fontSize:13,color:"#dc2626",fontWeight:700}}>{popErr}</p>}<button onClick={checkCode} style={{width:"100%",padding:14,background:"#16a34a",color:"#fff",border:"none",borderRadius:14,fontWeight:800,marginTop:12}}>Verify Code & Enter</button><button onClick={()=>setShowPop(false)} style={{width:"100%",padding:12,background:"#f1f5f9",border:"none",borderRadius:14,marginTop:8}}>Cancel</button></div></div>}
</div></main>}
