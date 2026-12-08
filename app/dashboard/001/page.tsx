"use client";
import { useState, useEffect } from "react";
const FACES = [{name:"Face 1"},{name:"Face 2"},{name:"Face 3"}];
export default function Dashboard001(){
  const [paused,setPaused]=useState<any>({});
  const [added,setAdded]=useState<string[]>([]);
  const [msg,setMsg]=useState("Founder 001 - Full Control - Touch any activity to see records");
  const [a,setA]=useState(""); const [b,setB]=useState("");
  useEffect(()=>{ fetch("/api/tooris-001").then(r=>r.json()).then(d=>{ setPaused(d.paused||{}); setAdded(d.added||[]); }).catch(()=>{}); },[]);
  async function doPause(key:string){
    const r=await fetch("/api/tooris-001",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"pause",key})});
    const d=await r.json(); setPaused(d.data.paused); setMsg(`PAUSE UPDATED - SERVER SAVED: ${key}`);
  }
  async function doAdd(){
    if(!a||!b){ setMsg("Type Name and Activity first"); return; }
    const r=await fetch("/api/tooris-001",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"add",a,b})});
    const d=await r.json(); setAdded(d.data.added); setMsg(`ADD - SERVER SAVED: ${a} - ${b}`); setA(""); setB("");
  }
  async function doRemove(name:string){
    const r=await fetch("/api/tooris-001",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"remove",a:name})});
    const d=await r.json(); setAdded(d.data.added); setMsg(`REMOVE - SERVER SAVED: ${name}`);
  }
  return <main style={{padding:20,fontFamily:"sans-serif"}}><h1>001 DASHBOARD - FOUNDER OS - Yubuindu Ediris Bolack Mamerika</h1><p>Reg: 001 | Title: OS | Phone: 08160861381 | Access: FULL - All Institute Records, Transactions, Documents, All Class Activities, All Exams</p><p>{msg}</p>
  <div style={{border:"1px solid #000",padding:12,margin:"12px 0"}}><h2>ADD RECORD - SERVER</h2><input value={a} onChange={e=>setA(e.target.value)} placeholder="Name" style={{padding:8,marginRight:8}} /><input value={b} onChange={e=>setB(e.target.value)} placeholder="Activity" style={{padding:8,marginRight:8}} /><button onClick={doAdd} style={{padding:8}}>ADD TO SERVER</button></div>
  <div><h2>SERVER RECORDS - {added.length}</h2>{added.map((x,i)=><p key={i}>{x} <button onClick={()=>doRemove(x.split(" - ")[0])}>REMOVE</button></p>)}</div>
  {FACES.map(f=>{ const key=f.name; const isPaused=paused[key]; return <section key={f.name} style={{border:"2px solid #000",padding:12,margin:"12px 0"}}><h2>{f.name}</h2><p>Status: {isPaused?"PAUSED - SERVER":"ACTIVE - SERVER"}</p><button onClick={()=>doPause(key)} style={{padding:8}}>{isPaused?"UNPAUSE":"PAUSE"}</button></section> })}
  </main>;
}
