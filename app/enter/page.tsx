"use client";
import { useState } from "react";
export default function P1(){
const [f,setF]=useState<any>({n:"",t:"Admission Number",id:"",e:"",p:"",ins:"",cat:"Student",role:"Student",st:"New Account",dob:"",g:"",m:"Single",gn:"",gp:"",gc:false,hn:"",hp:"",hc:false,hasG:"No",gan:"",gap:"",addr:""});
const [msg,setMsg]=useState("");
const s=(k:string,v:any)=>setF((p:any)=>({...p,[k]:v}));
const age=f.dob?new Date().getFullYear()-new Date(f.dob).getFullYear():0;
const needG=f.dob&&age<15, needH=f.g==="Woman / Female"&&f.m==="Married", needGu=f.hasG==="Yes";
const I={display:"block",width:"100%",padding:12,margin:"6px 0 12px"} as any;
async function go(e:any){e.preventDefault();
if(!f.n||!f.id||!f.e||!f.p||!f.ins||!f.dob||!f.g) return setMsg("Fill all required * - Address optional");
if(needG&&(!f.gn||!f.gp||!f.gc)) return setMsg("Guardian REQUIRED - below 15");
if(needH&&(!f.hn||!f.hp||!f.hc)) return setMsg("Husband Consent REQUIRED");
if(needGu&&(!f.gan||!f.gap)) return setMsg("Guarantor REQUIRED");
sessionStorage.setItem("tooris_face1","verified"); sessionStorage.setItem("tooris_verified_role",f.role);
setMsg("Verified..."); setTimeout(()=>location.href="/gateway",700);}
return <main style={{padding:20,maxWidth:480,margin:"0 auto",fontFamily:"sans-serif"}}><h1>Identity Verification</h1>
<form onSubmit={go} autoComplete="on">
<input style={I} placeholder="1. Full Name *" value={f.n} onChange={e=>s("n",e.target.value)}/>
<label>2. Admission / Registration Number *</label>
<select style={I} value={f.t} onChange={e=>s("t",e.target.value)}><option>Admission Number</option><option>Registration Number</option></select>
<input style={I} placeholder={`Type your ${f.t} here - e.g. ${f.t==="Admission Number"?"ADM-2026-001":"REG-2026-001"}`} value={f.id} onChange={e=>s("id",e.target.value)}/>
<input style={I} placeholder="3. Email *" value={f.e} onChange={e=>s("e",e.target.value)}/>
<input style={I} placeholder="4. Phone *" value={f.p} onChange={e=>s("p",e.target.value)}/>
<input style={I} placeholder="5. Institution *" value={f.ins} onChange={e=>s("ins",e.target.value)}/>
<select style={I} value={f.cat} onChange={e=>s("cat",e.target.value)}><option>Student</option><option>Teacher</option><option>Parent</option><option>Staff</option><option>Institution</option><option>Business</option></select>
<select style={I} value={f.role} onChange={e=>s("role",e.target.value)}><option>Student</option><option>Teacher</option><option>Parent</option><option>Staff</option><option>Institution Admin</option><option>Business</option></select>
<select style={I} value={f.st} onChange={e=>s("st",e.target.value)}><option>New Account</option><option>Existing Account</option></select>
<label>Age / DOB *</label><input style={I} type="date" value={f.dob} onChange={e=>s("dob",e.target.value)}/>{f.dob&&<p>Age: <b>{age}</b> {needG?"- Guardian REQUIRED":""}</p>}
<select style={I} value={f.g} onChange={e=>s("g",e.target.value)}><option value="">Gender *</option><option>Man / Male</option><option>Woman / Female</option></select>
<select style={I} value={f.m} onChange={e=>s("m",e.target.value)}><option>Single</option><option>Married</option><option>Divorced</option><option>Widowed</option></select>
{needG&&<div style={{background:"#fff3cd",padding:12,borderRadius:8}}><b>Guardian - Below 15</b><input style={I} placeholder="Guardian Name *" value={f.gn} onChange={e=>s("gn",e.target.value)}/><input style={I} placeholder="Guardian Phone *" value={f.gp} onChange={e=>s("gp",e.target.value)}/><label><input type="checkbox" checked={f.gc} onChange={e=>s("gc",e.target.checked)}/> Guardian Permission *</label></div>}
{needH&&<div style={{background:"#e7f3ff",padding:12,borderRadius:8}}><b>Husband Consent</b><input style={I} placeholder="Husband Name *" value={f.hn} onChange={e=>s("hn",e.target.value)}/><input style={I} placeholder="Husband Phone *" value={f.hp} onChange={e=>s("hp",e.target.value)}/><label><input type="checkbox" checked={f.hc} onChange={e=>s("hc",e.target.checked)}/> Husband Consent *</label></div>}
<select style={I} value={f.hasG} onChange={e=>s("hasG",e.target.value)}><option>No</option><option>Yes</option></select>
{needGu&&<div><input style={I} placeholder="Guarantor Name *" value={f.gan} onChange={e=>s("gan",e.target.value)}/><input style={I} placeholder="Guarantor Phone *" value={f.gap} onChange={e=>s("gap",e.target.value)}/></div>}
<textarea style={I} placeholder="Full Address (Optional)" value={f.addr} onChange={e=>s("addr",e.target.value)}/>
<button style={{width:"100%",padding:14,background:"#000",color:"#fff"}}>Verify →</button>
</form><p>{msg}</p></main>}
