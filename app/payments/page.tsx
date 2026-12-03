"use client";
import { useState } from "react";
export default function Pay(){
 const [out,setOut]=useState<any>(null); const [loading,setLoading]=useState(false);
 const [plan,setPlan]=useState("Pro - ₦5000/mo");
 const pay=async()=>{ setLoading(true); const amount = plan.includes("5000")?5000:plan.includes("15000")?15000:1000;
  const r=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({payerId:"user-1",amount,purpose:plan})}); setOut(await r.json()); setLoading(false); };
 return(<main style={{padding:20,fontFamily:"sans-serif",maxWidth:600,margin:"0 auto"}}><h1>TOORIS</h1><h2>Subscribe</h2>
 {["Free - ₦0","Pro - ₦5000/mo","School - ₦15000/mo"].map(p=>(<label key={p} style={{display:"block",padding:12,border:plan===p?"2px solid #000":"1px solid #ddd",margin:8,borderRadius:8}}><input type="radio" checked={plan===p} onChange={()=>setPlan(p)}/> {p}</label>))}
 <button onClick={pay} disabled={loading} style={{padding:12,width:"100%"}}>{loading?"Processing...":"Pay with Paystack"}</button>
 {out&&<pre style={{background:"#f5f5f5",padding:14,marginTop:14}}>{JSON.stringify(out,null,2)}</pre>}</main>);
}
