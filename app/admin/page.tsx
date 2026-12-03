"use client";
import { useEffect, useState } from "react";
export default function Admin(){
 const [d,setD]=useState<any>(null);
 useEffect(()=>{ fetch("/api/admin").then(r=>r.json()).then(setD) },[]);
 if(!d) return <div style={{padding:20}}>Loading...</div>;
 return <div style={{padding:20,fontFamily:"sans-serif"}}>
  <h1>Admin Dashboard</h1>
  <div style={{display:"flex",gap:16}}>
   <div style={{border:"1px solid #ddd",padding:16,borderRadius:8}}><b>Users</b><h2>{d.users}</h2></div>
   <div style={{border:"1px solid #ddd",padding:16,borderRadius:8}}><b>Payments</b><h2>{d.payments}</h2></div>
   <div style={{border:"1px solid #ddd",padding:16,borderRadius:8}}><b>Revenue</b><h2>₦{d.totalRevenue}</h2></div>
  </div>
 </div>
}
