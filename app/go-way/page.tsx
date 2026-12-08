"use client";
import { useState, useEffect } from "react";
export default function Face2(){
  const [items,setItems]=useState<any[]>([]); const [target,setTarget]=useState("Lion"); const [showPop,setShowPop]=useState(false); const [code,setCode]=useState(""); const [msg,setMsg]=useState(""); const [timeLeft,setTimeLeft]=useState(1200); const [showResend,setShowResend]=useState(false); const [isNew,setIsNew]=useState(true);
  useEffect(()=>{
    const email=localStorage.getItem("tooris_current_email")||""; const saved=localStorage.getItem("page1_"+email); const draft=localStorage.getItem("page1_draft");
    const data=saved?JSON.parse(saved):draft?JSON.parse(draft):null;
    const ap=JSON.parse(localStorage.getItem("tooris_001_approved_codes")||'["ADM-829341","TRS-REG-77XZ9","ADM-001","REG-001"]');
    const trueInfo=data && ap.includes(data.admission) && ap.includes(data.reg) && data.name && data.email && data.passport && data.sig;
    if(!trueInfo){ setMsg("Info NOT TRUE - No Code Generated - Server Blocked - Returning to Face 1"); setTimeout(()=>{window.location.href="/";},2000); return; }
    setItems(JSON.parse(localStorage.getItem("tooris_face2_items")||"[]"));
    const cfg=JSON.parse(localStorage.getItem("tooris_face2_config")||'{"target":"Lion"}'); setTarget(cfg.target||"Lion");
    const gen="CODE-"+Math.random().toString(36).slice(2,8).toUpperCase(); localStorage.setItem("tooris_face2_server_code",gen); localStorage.setItem("tooris_face2_server_updated",Date.now().toString());
    const last=localStorage.getItem("tooris_last_seen"); const role=localStorage.getItem("tooris_role")||"ordinary"; const hoursOff=last?(Date.now()-parseInt(last))/3600000:100; const must=role==="staff"||role==="business"?hoursOff>7:hoursOff>72; const isOld=localStorage.getItem("page1_draft")&&!must; if(isOld) setIsNew(false);
    const iv=setInterval(()=>{ setItems(prev=>[...prev].sort(()=>Math.random()-0.5)); },60000);
    const timer=setInterval(()=>{ setTimeLeft(p=>{ if(p<=1){ clearInterval(timer); window.location.href="/"; return 0; } return p-1; }); },1000);
    const rt=setTimeout(()=>setShowResend(true),300000); return ()=>{ clearInterval(iv); clearInterval(timer); clearTimeout(rt); };
  },[]);
  function hit(it:any){ if(!isNew){ window.location.href="/landing"; return; } if(it.title?.includes(target)||it.type==="conceal"){ setShowPop(true); setMsg("You found ONE conceal spot - Enter TRUE code - Expires 10 mins"); } else setMsg("Not this one - Directive: Hit "+target); }
  function submit(){ const real=localStorage.getItem("tooris_face2_server_code")||""; if(code.trim().toUpperCase()===real){ localStorage.setItem("tooris_last_seen",Date.now().toString()); setMsg("TRUE Code OK - Server Verified - Granting Access to Face 3..."); setTimeout(()=>{window.location.href="/landing";},1200); } else setMsg("Incorrect / Old Code - Server Updated After Change - Time left: "+Math.floor(timeLeft/60)+":"+String(timeLeft%60).padStart(2,"0")); }
  function resend(){ const gen="CODE-"+Math.random().toString(36).slice(2,8).toUpperCase(); localStorage.setItem("tooris_face2_server_code",gen); setTimeLeft(600); setShowResend(false); setMsg("New TRUE Code Generated - Server Updated - 10 mins"); setTimeout(()=>setShowResend(true),300000); }
  return <main style={{minHeight:"100vh",background:"#083b2a",padding:12,fontFamily:"sans-serif"}}>
  <div style={{maxWidth:520,margin:"0 auto"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}><span style={{background:"#d4af37",color:"#000",padding:"4px 10px",borderRadius:20,fontSize:12,fontWeight:700}}>Directive: Hit {target}</span><span style={{color:"#fff",fontSize:12}}>Time Left: {Math.floor(timeLeft/60)}:{String(timeLeft%60).padStart(2,"0")} - 20 mins</span></div>
  {items.length===0&&<div style={{background:"#fdf7e8",borderRadius:14,padding:20,textAlign:"center"}}><p>Waiting for 001 - No items yet today - 001 decides daily how many, from where, what</p><p style={{fontSize:12}}>Page fits 20 at once</p></div>}
  <div style={{display:"flex",flexDirection:"column",gap:10}}>{items.slice(0,20).map((it,i)=>(<div key={i} onClick={()=>hit(it)} style={{background:"#fdf7e8",borderRadius:14,padding:12,cursor:"pointer"}}><span style={{fontSize:10,background:"#eee",padding:"2px 6px",borderRadius:10}}>{it.type} - {it.source||"By 001"}</span><div style={{fontSize:40,textAlign:"center",margin:"6px 0"}}>{it.emoji||"📰"}</div><b style={{fontSize:13}}>{it.title}</b><p style={{fontSize:11,color:"#666"}}>{it.desc||""}</p>{it.video&&<p>▶️ {it.video}</p>}</div>))}</div>
  {showResend&&isNew&&<button onClick={resend} style={{background:"#d4af37",padding:12,width:"100%",border:"none",borderRadius:10,fontWeight:700,marginTop:10}}>Resend Code</button>}<p style={{color:"#fff",textAlign:"center",fontSize:12}}>{msg}</p></div>
  {showPop&&<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{background:"#fff",padding:20,borderRadius:16,width:"90%",maxWidth:340}}><h3>Enter Code - Conceal Spot</h3><input placeholder="Enter Code" value={code} onChange={e=>setCode(e.target.value)} style={{width:"100%",padding:12,borderRadius:10,border:"1px solid #ccc"}} /><button onClick={submit} style={{background:"#0a7a55",color:"#fff",padding:12,width:"100%",border:"none",borderRadius:10,marginTop:10}}>Submit - Go to Face 3</button><button onClick={()=>setShowPop(false)} style={{width:"100%",padding:8,marginTop:6}}>Close</button><p style={{fontSize:12}}>{msg}</p></div></div>}
  </main>;
}
