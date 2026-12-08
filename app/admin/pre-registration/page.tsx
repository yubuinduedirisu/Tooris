"use client";
import { useEffect, useState } from "react";
export default function Admin(){
const [list,setList]=useState<any[]>([]);
const [f,setF]=useState({name:"",institution:"",idType:"Admission Number",idNumber:"",role:"Student"});
const [csv,setCsv]=useState(""); const [msg,setMsg]=useState(""); const [q,setQ]=useState("");
const load=async()=>{const r=await fetch("/api/admin/registrations"); const j=await r.json(); setList(j.list||[])};
useEffect(()=>{load()},[]);
const add=async()=>{const r=await fetch("/api/admin/registrations",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)}); const j=await r.json(); setMsg(j.ok ? "Added. Total: " + j.total : j.msg); if(j.ok) load()};
const imp=async()=>{const r=await fetch("/api/admin/registrations",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({bulk:csv})}); const j=await r.json(); setMsg("Added: " + j.added + " | Errors: " + (j.errors ? j.errors.join(" | ") : "None") + " | Total: " + j.total); load()};
const toggle=async(id:string,active:boolean)=>{await fetch("/api/admin/registrations",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,active:!active})}); load()};
const del=async(id:string)=>{if(!confirm("Delete?"))return; await fetch("/api/admin/registrations",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id})}); load()};
const I={display:"block",width:"100%",padding:12,margin:"5px 0 10px",border:"1.5px solid #e2e8f0",borderRadius:12,background:"#f8fafc",fontSize:14,boxSizing:"border-box"} as any;
const filtered=list.filter((r: any) =>(r.name+r.institution+r.idNumber).toLowerCase().includes(q.toLowerCase()));
return <main style={{padding:16,maxWidth:600,margin:"0 auto",fontFamily:"system-ui",background:"#eef2f7",minHeight:"100vh"}}>
<h1 style={{fontSize:22,fontWeight:900}}>Admin - Pre-Registration</h1><p style={{color:"#475569",fontSize:13}}>Total: <b>{list.length}</b></p>
<div style={{background:"#fff",borderRadius:18,padding:16,marginBottom:12}}><b>Add One User</b>
<input style={I} placeholder="Full Name" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/>
<input style={I} placeholder="Institution" value={f.institution} onChange={e=>setF({...f,institution:e.target.value})}/>
<select style={I} value={f.idType} onChange={e=>setF({...f,idType:e.target.value})}><option>Admission Number</option><option>Registration Number</option><option>Student ID</option><option>Staff ID</option><option>National ID (NIN)</option><option>Passport (Optional) Number</option><option>Voter Card</option></select>
<input style={I} placeholder="ID Number" value={f.idNumber} onChange={e=>setF({...f,idNumber:e.target.value})}/>
<select style={I} value={f.role} onChange={e=>setF({...f,role:e.target.value})}><option>Student</option><option>Teacher</option><option>Parent</option><option>Staff</option><option>Institution</option><option>Business</option></select>
<button onClick={add} style={{width:"100%",padding:13,background:"#0f172a",color:"#fff",border:"none",borderRadius:12,fontWeight:800}}>Add User</button></div>
<div style={{background:"#fff",borderRadius:18,padding:16,marginBottom:12}}><b>Bulk Import - CSV</b>
<textarea style={{...I,height:100}} placeholder="Full Name, Institution, ID Type, ID Number, Role" value={csv} onChange={e=>setCsv(e.target.value)}/>
<button onClick={imp} style={{width:"100%",padding:13,background:"#2563eb",color:"#fff",border:"none",borderRadius:12,fontWeight:800}}>Import CSV</button><p style={{fontSize:12,color:"#dc2626",fontWeight:700}}>{msg}</p></div>
<div style={{background:"#fff",borderRadius:18,padding:16}}><b>Registered List</b><input style={I} placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)}/>
{filtered.map((r: any) =><div key={r.id} style={{border:"1px solid #f1f5f9",borderRadius:12,padding:10,marginBottom:8}}><b>{r.name}</b><div style={{fontSize:12,color:"#475569"}}>{r.institution} - {r.idType}: {r.idNumber} - {r.role} - {r.active?"Active":"Deactivated"}</div><div style={{display:"flex",gap:6,marginTop:6}}><button onClick={()=>toggle(r.id,r.active)} style={{padding:"6px 10px",borderRadius:99,border:"1px solid #e2e8f0",background:"#fff",fontSize:12}}>{r.active?"Deactivate":"Activate"}</button><button onClick={()=>del(r.id)} style={{padding:"6px 10px",borderRadius:99,border:"1px solid #fecaca",background:"#fff1f2",fontSize:12}}>Delete</button></div></div>)}
{filtered.length===0&&<p style={{fontSize:13,color:"#64748b"}}>No records found.</p>}</div></main>}
