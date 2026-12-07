"use client";
import { useState } from "react";
export default function Services(){
 const services=[
  {id:1,name:"House Cleaning",price:15000,desc:"Full home deep clean"},
  {id:2,name:"Plumbing Repair",price:12000,desc:"Fix leaks, taps, pipes"},
  {id:3,name:"AC Repair",price:20000,desc:"AC servicing & repair"},
 ];
 const [msg,setMsg]=useState("");
 async function book(s:any){
  const r=await fetch("/api/payments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({amount:s.price})});
  const d=await r.json();
  setMsg(d.success?`Booked ${s.name} - N${s.price}`:"Failed");
 }
 return <div style={{padding:20,fontFamily:"sans-serif",maxWidth:700,margin:"0 auto"}}>
  <h1>Book a Service</h1>
  {services.map((s: any) =><div key={s.id} style={{border:"1px solid #ddd",padding:16,borderRadius:8,marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
   <div><b>{s.name}</b><div>{s.desc}</div><div>N{s.price}</div></div>
   <button onClick={()=>book(s)} style={{background:"#000",color:"#fff",padding:"10px 16px",borderRadius:8,border:"none"}}>Book Now</button>
  </div>)}
  {msg && <p>{msg}</p>}
  <p><a href="/admin">View Admin Dashboard</a></p>
 </div>
}
