"use client";
import { useState } from "react";
export default function Landing(){
 const [choice,setChoice]=useState("");
 const options=["Create / New","Continue","Institution Selection","Institutional Access","Market / Enterprise Portal"];
 return (
  <div style={{padding:20,fontFamily:"sans-serif",maxWidth:700,margin:"0 auto",textAlign:"center"}}>
   <h1>TOORIS</h1>
   <p>Secure, multilingual, AI-powered educational ecosystem.</p>
   <p style={{color:"green"}}>Identity + Gateway Verified</p>
   <div style={{display:"grid",gap:12,marginTop:20}}>
    {options.map((o: any) =>(
     <button key={o} onClick={()=>setChoice(o)} style={{padding:14,borderRadius:10,border:"1px solid #ddd",background:choice===o?"#000":"#fff",color:choice===o?"#fff":"#000",fontSize:16}}>{o}</button>
    ))}
   </div>
   {choice && <p style={{marginTop:16}}>Selected: <b>{choice}</b> - Access depends on verified role.</p>}
   <p style={{marginTop:16,fontSize:12,color:"#888"}}>Session: Ordinary 1hr / Admin 30min - Enforced in Batch 3</p>
  </div>
 );
}
