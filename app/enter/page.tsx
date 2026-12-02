"use client";
import { useState } from "react";
export default function P1(){
const [f,setF]=useState<any>({n:"",t:"Admission Number",id:"",e:"",p:"",ins:"",role:"Student",st:"New Account",dob:"",g:"",m:"Single",gn:"",gp:"",gc:false,hn:"",hp:"",hc:false,hasG:"No",gan:"",gap:"",addr:""});
const [msg,setMsg]=useState(""); const [open,setOpen]=useState(false);
const s=(k:string,v:any)=>setF((p:any)=>({...p,[k]:v}));
const age=f.dob?new Date().getFullYear()-new Date(f.dob).getFullYear():0;
const needG=f.dob&&age<15, needH=f.g==="Woman / Female"&&f.m==="Married", needGu=f.hasG==="Yes";
const I={display:"block",width:"100%",padding:"11px 12px",margin:"4px 0 9px",border:"2px solid #0f172a",borderRadius:10,background:"#fff",color:"#000",fontSize:13,boxSizing:"border-box"} as any;
const L={fontWeight:700,fontSize:10,color:"#475569"} as any;
const G={display:"grid",gridTemplateColumns:"1fr 1fr",gap:8} as any;cat >> app/enter/page.tsx << 'EOF'
const ROLES=[
{name:"Student",icon:"🎓",c:"linear-gradient(135deg,#0ea5e9,#2563eb)"},
{name:"Teacher",icon:"👩‍🏫",c:"linear-gradient(135deg,#22c55e,#15803d)"},
{name:"Parent",icon:"👨‍👩‍👧",c:"linear-gradient(135deg,#f59e0b,#ea580c)"},
{name:"Staff",icon:"🏫",c:"linear-gradient(135deg,#a78bfa,#7c3aed)"},
{name:"Institution",icon:"🏛️",c:"linear-gradient(135deg,#f87171,#dc2626)"},
{name:"Business",icon:"💼",c:"linear-gradient(135deg,#06b6d4,#0891b2)"},
{name:"Superior (Founder)",icon:"👑",c:"linear-gradient(135deg,#111827,#000)"},
{name:"Super (F Assistant)",icon:"🤖",c:"linear-gradient(135deg,#c084fc,#7c3aed,#0ea5e9)"},
];
const cur=ROLES.find(r=>r.name===f.role)||ROLES[0];
async function go(e:any){e.preventDefault();
if(!f.n||!f.id||!f.e||!f.p||!f.ins||!f.dob||!f.g) return setMsg("Fill all *");
if(needG&&(!f.gn||!f.gp||!f.gc)) return setMsg("Guardian REQUIRED");
if(needH&&(!f.hn||!f.hp||!f.hc)) return setMsg("Husband Consent REQUIRED");
if(needGu&&(!f.gan||!f.gap)) return setMsg("Guarantor REQUIRED");
sessionStorage.setItem("tooris_face1","verified"); sessionStorage.setItem("tooris_verified_role",f.role);
setMsg("Verified..."); setTimeout(()=>location.href="/gateway",700);}cat >> app/enter/page.tsx << 'EOF'
return <main style={{padding:12,maxWidth:360,margin:"0 auto",fontFamily:"system-ui",background:"#f1f5f9",minHeight:"100vh"}}>
<div style={{background:"#fff",borderRadius:18,padding:14,position:"relative"}}>
<div style={{textAlign:"center"}}><div style={{width:34,height:34,margin:"0 auto",borderRadius:12,background:"linear-gradient(135deg,#0ea5e9,#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>✦</div><h1 style={{fontSize:17,margin:"6px 0 1px"}}>Identity Verification</h1><p style={{fontSize:10,color:"#94a3b8",margin:0}}>AI • Scientific • Secure</p></div>
<form onSubmit={go} style={{marginTop:10}}>
<label style={L}>FULL NAME *</label><input style={I} placeholder="Type Full Name" value={f.n} onChange={e=>s("n",e.target.value)}/>
<div style={G}><div><label style={L}>ID TYPE *</label><select style={I} value={f.t} onChange={e=>s("t",e.target.value)}><option>Admission Number</option><option>Registration Number</option></select></div><div><label style={L}>ID NUMBER *</label><input style={I} placeholder="ADM-..." value={f.id} onChange={e=>s("id",e.target.value)}/></div></div>
<div style={G}><div><label style={L}>EMAIL *</label><input style={I} placeholder="Email" value={f.e} onChange={e=>s("e",e.target.value)}/></div><div><label style={L}>PHONE *</label><input style={I} placeholder="+234..." value={f.p} onChange={e=>s("p",e.target.value)}/></div></div>
<label style={L}>INSTITUTION *</label><input style={I} placeholder="School" value={f.ins} onChange={e=>s("ins",e.target.value)}/>
<label style={L}>PORTAL / ROLE * — ONE ONLY</label><select style={I} value={f.role} onChange={e=>s("role",e.target.value)}>{ROLES.map(r=><option key={r.name} value={r.name}>{r.icon} {r.name}</option>)}</select>
<div style={G}><div><label style={L}>STATUS</label><select style={I} value={f.st} onChange={e=>s("st",e.target.value)}><option>New Account</option><option>Existing Account</option></select></div><div><label style={L}>DOB *</label><input style={I} type="date" value={f.dob} onChange={e=>s("dob",e.target.value)}/></div></div>
{f.dob&&<p style={{fontSize:11}}>Age: <b>{age}</b> {needG?"Guardian REQUIRED":"OK"}</p>}
<div style={G}><div><label style={L}>GENDER *</label><select style={I} value={f.g} onChange={e=>s("g",e.target.value)}><option value="">Gender</option><option>Man / Male</option><option>Woman / Female</option></select></div><div><label style={L}>MARITAL</label><select style={I} value={f.m} onChange={e=>s("m",e.target.value)}><option>Single</option><option>Married</option><option>Divorced</option><option>Widowed</option></select></div></div>
{needG&&<div style={{background:"#fffbeb",padding:10,borderRadius:10,border:"2px solid #f59e0b"}}><b>Guardian - Below 15</b><input style={I} placeholder="Guardian Name *" value={f.gn} onChange={e=>s("gn",e.target.value)}/><input style={I} placeholder="Guardian Phone *" value={f.gp} onChange={e=>s("gp",e.target.value)}/><label><input type="checkbox" checked={f.gc} onChange={e=>s("gc",e.target.checked)}/> Guardian Permission *</label></div>}
{needH&&<div style={{background:"#eff6ff",padding:10,borderRadius:10,border:"2px solid #3b82f6"}}><b>Husband Consent</b><input style={I} placeholder="Husband Name *" value={f.hn} onChange={e=>s("hn",e.target.value)}/><input style={I} placeholder="Husband Phone *" value={f.hp} onChange={e=>s("hp",e.target.value)}/><label><input type="checkbox" checked={f.hc} onChange={e=>s("hc",e.target.checked)}/> Husband Consent *</label></div>}
<label style={L}>GUARANTOR?</label><select style={I} value={f.hasG} onChange={e=>s("hasG",e.target.value)}><option>No</option><option>Yes</option></select>
{needGu&&<div><input style={I} placeholder="Guarantor Name *" value={f.gan} onChange={e=>s("gan",e.target.value)}/><input style={I} placeholder="Guarantor Phone *" value={f.gap} onChange={e=>s("gap",e.target.value)}/></div>}
<label style={L}>ADDRESS (Optional)</label><textarea style={{...I,height:44}} placeholder="Full Address - Optional" value={f.addr} onChange={e=>s("addr",e.target.value)}/>
<button style={{width:"100%",padding:12,background:"#0f172a",color:"#fff",border:"none",borderRadius:10,fontWeight:700}}>Verify Identity →</button>
<p style={{textAlign:"center",fontSize:11,color:"red"}}>{msg}</p>
</form>
<button type="button" onClick={()=>setOpen(!open)} style={{position:"absolute",right:14,bottom:14,width:26,height:26,borderRadius:99,border:"none",background:"transparent",color:"#94a3b8",fontSize:18}}>{open?"✕":"›"}</button>
{open&&<div style={{position:"absolute",right:10,bottom:44,background:"#fff",border:"1px solid #e2e8f0",borderRadius:16,padding:10,boxShadow:"0 10px 30px rgba(0,0,0,.15)",display:"flex",flexDirection:"column",gap:8}}>{ROLES.map(r=><button key={r.name} type="button" onClick={()=>{s("role",r.name);setOpen(false)}} style={{display:"flex",alignItems:"center",gap:8,border:"1px solid #e2e8f0",background:"#fff",borderRadius:99,padding:"5px 10px 5px 5px",fontSize:11,fontWeight:700}}><span style={{width:26,height:26,borderRadius:99,background:r.c,display:"flex",alignItems:"center",justifyContent:"center"}}>{r.icon}</span>{r.name}</button>)}</div>}
</div><p style={{textAlign:"center",fontSize:9,color:"#94a3b8"}}>Portal: {cur.icon} {cur.name} • Tap › bottom-right</p></main>}
return <main style={{padding:12,maxWidth:360,margin:"0 auto",fontFamily:"system-ui",background:"#f1f5f9",minHeight:"100vh"}}>
<div style={{background:"#fff",borderRadius:18,padding:14,position:"relative"}}>
<div style={{textAlign:"center"}}><div style={{width:34,height:34,margin:"0 auto",borderRadius:12,background:"linear-gradient(135deg,#0ea5e9,#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>✦</div><h1 style={{fontSize:17,margin:"6px 0 1px"}}>Identity Verification</h1><p style={{fontSize:10,color:"#94a3b8",margin:0}}>AI • Scientific • Secure</p></div>
<form onSubmit={go} style={{marginTop:10}}>
<label style={L}>FULL NAME *</label><input style={I} placeholder="Type Full Name" value={f.n} onChange={e=>s("n",e.target.value)}/>
<div style={G}><div><label style={L}>ID TYPE *</label><select style={I} value={f.t} onChange={e=>s("t",e.target.value)}><option>Admission Number</option><option>Registration Number</option></select></div><div><label style={L}>ID NUMBER *</label><input style={I} placeholder="ADM-..." value={f.id} onChange={e=>s("id",e.target.value)}/></div></div>
<div style={G}><div><label style={L}>EMAIL *</label><input style={I} placeholder="Email" value={f.e} onChange={e=>s("e",e.target.value)}/></div><div><label style={L}>PHONE *</label><input style={I} placeholder="+234..." value={f.p} onChange={e=>s("p",e.target.value)}/></div></div>
<label style={L}>INSTITUTION *</label><input style={I} placeholder="School" value={f.ins} onChange={e=>s("ins",e.target.value)}/>
<label style={L}>PORTAL / ROLE * — ONE ONLY</label><select style={I} value={f.role} onChange={e=>s("role",e.target.value)}>{ROLES.map(r=><option key={r.name} value={r.name}>{r.icon} {r.name}</option>)}</select>
<div style={G}><div><label style={L}>STATUS</label><select style={I} value={f.st} onChange={e=>s("st",e.target.value)}><option>New Account</option><option>Existing Account</option></select></div><div><label style={L}>DOB *</label><input style={I} type="date" value={f.dob} onChange={e=>s("dob",e.target.value)}/></div></div>
{f.dob&&<p style={{fontSize:11}}>Age: <b>{age}</b> {needG?"Guardian REQUIRED":"OK"}</p>}
<div style={G}><div><label style={L}>GENDER *</label><select style={I} value={f.g} onChange={e=>s("g",e.target.value)}><option value="">Gender</option><option>Man / Male</option><option>Woman / Female</option></select></div><div><label style={L}>MARITAL</label><select style={I} value={f.m} onChange={e=>s("m",e.target.value)}><option>Single</option><option>Married</option><option>Divorced</option><option>Widowed</option></select></div></div>
{needG&&<div style={{background:"#fffbeb",padding:10,borderRadius:10,border:"2px solid #f59e0b"}}><b>Guardian - Below 15</b><input style={I} placeholder="Guardian Name *" value={f.gn} onChange={e=>s("gn",e.target.value)}/><input style={I} placeholder="Guardian Phone *" value={f.gp} onChange={e=>s("gp",e.target.value)}/><label><input type="checkbox" checked={f.gc} onChange={e=>s("gc",e.target.checked)}/> Guardian Permission *</label></div>}
{needH&&<div style={{background:"#eff6ff",padding:10,borderRadius:10,border:"2px solid #3b82f6"}}><b>Husband Consent</b><input style={I} placeholder="Husband Name *" value={f.hn} onChange={e=>s("hn",e.target.value)}/><input style={I} placeholder="Husband Phone *" value={f.hp} onChange={e=>s("hp",e.target.value)}/><label><input type="checkbox" checked={f.hc} onChange={e=>s("hc",e.target.checked)}/> Husband Consent *</label></div>}
<label style={L}>GUARANTOR?</label><select style={I} value={f.hasG} onChange={e=>s("hasG",e.target.value)}><option>No</option><option>Yes</option></select>
{needGu&&<div><input style={I} placeholder="Guarantor Name *" value={f.gan} onChange={e=>s("gan",e.target.value)}/><input style={I} placeholder="Guarantor Phone *" value={f.gap} onChange={e=>s("gap",e.target.value)}/></div>}
<label style={L}>ADDRESS (Optional)</label><textarea style={{...I,height:44}} placeholder="Full Address - Optional" value={f.addr} onChange={e=>s("addr",e.target.value)}/>
<button style={{width:"100%",padding:12,background:"#0f172a",color:"#fff",border:"none",borderRadius:10,fontWeight:700}}>Verify Identity →</button>
<p style={{textAlign:"center",fontSize:11,color:"red"}}>{msg}</p>
</form>
<button type="button" onClick={()=>setOpen(!open)} style={{position:"absolute",right:14,bottom:14,width:26,height:26,borderRadius:99,border:"none",background:"transparent",color:"#94a3b8",fontSize:18}}>{open?"✕":"›"}</button>
{open&&<div style={{position:"absolute",right:10,bottom:44,background:"#fff",border:"1px solid #e2e8f0",borderRadius:16,padding:10,boxShadow:"0 10px 30px rgba(0,0,0,.15)",display:"flex",flexDirection:"column",gap:8}}>{ROLES.map(r=><button key={r.name} type="button" onClick={()=>{s("role",r.name);setOpen(false)}} style={{display:"flex",alignItems:"center",gap:8,border:"1px solid #e2e8f0",background:"#fff",borderRadius:99,padding:"5px 10px 5px 5px",fontSize:11,fontWeight:700}}><span style={{width:26,height:26,borderRadius:99,background:r.c,display:"flex",alignItems:"center",justifyContent:"center"}}>{r.icon}</span>{r.name}</button>)}</div>}
</div><p style={{textAlign:"center",fontSize:9,color:"#94a3b8"}}>Portal: {cur.icon} {cur.name} • Tap › bottom-right</p></main>}
