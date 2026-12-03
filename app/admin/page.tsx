"use client";
import { useEffect, useState } from "react";
export default function Admin(){
 const [data,setData]=useState<any>(null);
 useEffect(()=>{ fetch("/api/admin").then(r=>r.json()).then(setData).catch(()=>setData({error:"API not ready"})) },[]);
 return <div style={{padding:20}}>
  <h1>Admin Dashboard</h1>
  {!data ? <p>Loading...</p> : <pre>{JSON.stringify(data,null,2)}</pre>}
 </div>
}
