"use client";
import { useState } from "react";
export default function Role(){
 const [role,setRole]=useState("");
 const roles=["Student","Teacher","Admin","Parent","Enterprise"];
 return (
  <div style={{padding:20,fontFamily:"sans-serif",maxWidth:600,margin:"0 auto",textAlign:"center"}}>
   <h1>Select Your Role</h1>
   <p>Role decides what you can see. Admin is verified separately.</p>
   <div style={{display:"grid",gap:12,marginTop:20}}>
    {roles.map((r: any) =>(
     <button key={r} onClick={()=>setRole(r)} style={{padding:14,borderRadius:10,border:"1px solid #ddd",background:role===r?"#000":"#fff",color:role===r?"#fff":"#000",fontSize:16}}>{r}</button>
    ))}
   </div>
   {role && <p style={{marginTop:16}}>Selected Role: <b>{role}</b></p>}
   <button style={{marginTop:16,padding:"12px 20px",borderRadius:8,background:"#000",color:"#fff",border:"none",width:"100%"}}>CONTINUE TO INSTITUTION</button>
  </div>
 );
}
