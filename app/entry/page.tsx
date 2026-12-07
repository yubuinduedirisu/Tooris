"use client";
import { useState } from "react";
export default function Entry(){
 const [form,setForm]=useState({idType:"Registration Number",idNumber:"",fullName:"",institution:"",contact:"",email:"",accountType:"New"});
 const [res,setRes]=useState<any>(null);
 const [loading,setLoading]=useState(false);
 async function submit(){
  setLoading(true);
  const r=await fetch("/api/entry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
  setRes(await r.json()); setLoading(false);
 }
 return <div style={{padding:20,fontFamily:"sans-serif",maxWidth:600,margin:"0 auto"}}>
  <h1>Identity Entry</h1>
  <p>Enter your authorised registration details to continue.</p>
  <label><b>Account</b></label>
  <select value={form.accountType} onChange={e=>setForm({...form,accountType:e.target.value})} style={{display:"block",width:"100%",padding:10,margin:"6px 0 12px"}}>
   <option>New</option><option>Continue</option>
  </select>
  <label><b>Identification Type</b></label>
  <select value={form.idType} onChange={e=>setForm({...form,idType:e.target.value})} style={{display:"block",width:"100%",padding:10,margin:"6px 0 12px"}}>
   <option>Registration Number</option><option>Admission Number</option>
  </select>
  {["idNumber","fullName","institution","contact","email"].map((f: any) =>(
   <div key={f} style={{marginBottom:12}}>
    <label style={{textTransform:"capitalize",fontWeight:"bold"}}>{f}</label>
    <input value={(form as any)[f]} onChange={e=>setForm({...form,[f]:e.target.value})} placeholder={f} style={{display:"block",width:"100%",padding:10,borderRadius:8,border:"1px solid #ddd",marginTop:4}}/>
   </div>
  ))}
  <button onClick={submit} disabled={loading} style={{background:"#000",color:"#fff",padding:"12px 20px",borderRadius:8,border:"none",width:"100%"}}>{loading?"Checking...":"CONTINUE"}</button>
  {res && <div style={{marginTop:16,border:"1px solid #ddd",padding:14,borderRadius:10}}>
   <p><b>{res.status}:</b> {res.message}</p>
   {res.next && <p>Next: {res.next}</p>}
   {res.warnings?.map((w:string,i:number)=><p key={i} style={{color:"red"}}>⚠️ {w}</p>)}
  </div>}
 </div>
}
