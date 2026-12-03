"use client";
import { useState } from "react";
export default function Parent(){
 const [out,setOut]=useState<any>(null); const [loading,setLoading]=useState(false);
 const load=async()=>{ setLoading(true); try{ const r=await fetch("/api/ai/progress",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentName:"Student",scores:[{subject:"Maths",score:85},{subject:"English",score:60}]})}); setOut(await r.json()); }catch{ setOut({error:"Failed"}); } setLoading(false); };
 return(<main style={{padding:20,fontFamily:"sans-serif",maxWidth:700,margin:"0 auto"}}>
  <h1>TOORIS</h1><h2>Parent | Progress Report</h2>
  <button onClick={load} disabled={loading} style={{padding:12}}>{loading?"Loading...":"Get Progress Report"}</button>
  {out&&<div style={{background:"#f5f5f5",padding:14,marginTop:14,whiteSpace:"pre-wrap"}}>{JSON.stringify(out,null,2)}</div>}
 </main>);
}
