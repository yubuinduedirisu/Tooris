"use client";
import { useState } from "react";
export default function Institution(){
 const [name,setName]=useState("");
 const [res,setRes]=useState<any>(null);
 async function check(){
  const r=await fetch("/api/institution",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name})});
  setRes(await r.json());
 }
 return (
  <div style={{padding:20,fontFamily:"sans-serif",maxWidth:600,margin:"0 auto",textAlign:"center"}}>
   <h1>Select Institution</h1>
   <p>Enter institution name or code. Must be verified to continue.</p>
   <input value={name} onChange={e=>setName(e.target.value)} placeholder="Institution name / code" style={{display:"block",width:"100%",padding:12,borderRadius:8,border:"1px solid #ddd",textAlign:"center"}}/>
   <button onClick={check} style={{background:"#000",color:"#fff",padding:"12px 20px",borderRadius:8,border:"none",width:"100%",marginTop:12}}>VERIFY INSTITUTION</button>
   {res && <p style={{marginTop:16}}><b>{res.status}:</b> {res.message}</p>}
  </div>
 );
}
