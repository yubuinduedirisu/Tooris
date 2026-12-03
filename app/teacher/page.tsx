"use client";
import { useState } from "react";
export default function Teacher(){
 const [name,setName]=useState(""); const [subject,setSubject]=useState("Maths"); const [work,setWork]=useState(""); const [out,setOut]=useState(""); const [loading,setLoading]=useState(false);
 const gen=async()=>{ setLoading(true); try{ const r=await fetch("/api/ai/feedback",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentName:name,subject,work})}); const j=await r.json(); setOut(j.feedback||j.error||JSON.stringify(j)); }catch{ setOut("Failed"); } setLoading(false); };
 return(<main style={{padding:20,fontFamily:"sans-serif",maxWidth:700,margin:"0 auto"}}>
  <h1>TOORIS</h1><h2>Teacher | AI Feedback</h2>
  <input value={name} onChange={e=>setName(e.target.value)} placeholder="Student name" style={{padding:10,width:"100%",marginBottom:8}}/>
  <input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="Subject" style={{padding:10,width:"100%",marginBottom:8}}/>
  <textarea value={work} onChange={e=>setWork(e.target.value)} placeholder="Paste student work / answer here..." style={{width:"100%",height:120,padding:10}}/>
  <button onClick={gen} disabled={loading||!name||!work} style={{padding:12,marginTop:10}}>{loading?"Generating...":"Generate Feedback"}</button>
  {out&&<div style={{background:"#f5f5f5",padding:14,marginTop:14,whiteSpace:"pre-wrap"}}>{out}</div>}
 </main>);
}
