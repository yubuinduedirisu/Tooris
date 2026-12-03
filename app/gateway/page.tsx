"use client";
import { useState } from "react";
export default function Gateway(){
 const [code,setCode]=useState("");
 const [res,setRes]=useState<any>(null);
 const [loading,setLoading]=useState(false);
 async function verify(){
  setLoading(true);
  const r=await fetch("/api/gateway",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code})});
  setRes(await r.json()); setLoading(false);
 }
 return <div style={{padding:20,fontFamily:"sans-serif",maxWidth:600,margin:"0 auto",textAlign:"center"}}>
  <h1>🔐 Verification Gateway</h1>
  <p>Enter your gateway code to continue.</p>
  <div style={{background:"#f5f5f5",padding:16,borderRadius:10,margin:"12px 0"}}>📢 General Notice Board - Neutral Flyers / Banners</div>
  <input value={code} onChange={e=>setCode(e.target.value)} placeholder="Enter 6-digit code" style={{display:"block",width:"100%",padding:12,borderRadius:8,border:"1px solid #ddd",textAlign:"center",fontSize:18,letterSpacing:4}}/>
  <button onClick={verify} disabled={loading} style={{background:"#000",color:"#fff",padding:"12px 20px",borderRadius:8,border:"none",width:"100%",marginTop:12}}>{loading?"Verifying...":"VERIFY CODE"}</button>
  {res && <div style={{marginTop:16,border:"1px solid #ddd",padding:14,borderRadius:10}}>
   <p><b>{res.status}:</b> {res.message}</p>
   {res.next && <p>Next: {res.next}</p>}
  </div>}
 </div>
}
