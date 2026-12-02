"use client";
import { useState } from "react";
export default function P1(){
const [f,setF]=useState<any>({n:"",t:"Admission Number",id:"",e:"",p:"",ins:"",role:"Student",st:"New Account",dob:"",g:"",m:"Single",gn:"",gp:"",gc:false,hn:"",hp:"",hc:false,hasG:"No",gan:"",gap:"",country:"Nigeria",state:"",city:"",lga:"",addr:""});
const [msg,setMsg]=useState(""); const [open,setOpen]=useState(false);
const s=(k:string,v:any)=>setF((p:any)=>({...p,[k]:v}));
const age=f.dob?new Date().getFullYear()-new Date(f.dob).getFullYear():0;
const needG=f.dob&&age<15, needH=f.g==="Woman / Female"&&f.m==="Married", needGu=f.hasG==="Yes";
// ID TYPE EXPLAINER - fixes confusion
const IDHELP:any={ "Admission Number":"This is your Admission No. given by your school on admission letter. Example: ADM-2024-001", "Registration Number":"Your Reg No. from school / JAMB / exam body. Example: REG-2024-001", "Student ID":"Your Student ID Card Number", "Staff ID":"Your Staff / Employee ID", "National ID (NIN)":"Your 11-digit National Identity Number", "Passport Number":"Your International Passport Number", "Voter Card":"Your Voter's Card Number" };
const I={display:"block",width:"100%",padding:"13px 14px",margin:"5px 0 10px",border:"1.5px solid #e2e8f0",borderRadius:12,background:"#fff",color:"#0f172a",fontSize:14,boxSizing:"border-box",outline:"none"} as any;
const L={fontWeight:700,fontSize:11,letterSpacing:.5,color:"#334155",textTransform:"uppercase"} as any;
const G={display:"grid",gridTemplateColumns:"1fr 1fr",gap:10} as any;
const CARD={background:"#fff",borderRadius:20,padding:16,boxShadow:"0 10px 40px rgba(15,23,42,.08)",border:"1px solid #f1f5f9"} as any;
const SEC={display:"flex",alignItems:"center",gap:8,fontWeight:800,fontSize:13,color:"#0f172a",margin:"18px 0 10px",paddingBottom:8,borderBottom:"2px solid #f1f5f9"} as any;
const ROLES=[
{name:"Student",icon:"🎓",c:"linear-gradient(135deg,#0ea5e9,#2563eb)",d:"Learner Portal"},
{name:"Teacher",icon:"👩‍🏫",c:"linear-gradient(135deg,#22c55e,#15803d)",d:"Educator Portal"},
{name:"Parent",icon:"👨‍👩‍👧",c:"linear-gradient(135deg,#f59e0b,#ea580c)",d:"Guardian Portal"},
{name:"Staff",icon:"🏫",c:"linear-gradient(135deg,#a78bfa,#7c3aed)",d:"School Staff"},
{name:"Institution",icon:"🏛️",c:"linear-gradient(135deg,#f87171,#dc2626)",d:"School / University"},
{name:"Business",icon:"💼",c:"linear-gradient(135deg,#06b6d4,#0891b2)",d:"Partner / Business"},
{name:"Superior (Founder)",icon:"👑",c:"linear-gradient(135deg,#111827,#000)",d:"Founder Access"},
{name:"Super (F Assistant)",icon:"🤖",c:"linear-gradient(135deg,#c084fc,#7c3aed,#0ea5e9)",d:"AI Assistant"},
];
const cur=ROLES.find(r=>r.name===f.role)||ROLES[0];
const COUNTRIES=["Nigeria","Ghana","Kenya","South Africa","United Kingdom","United States","Canada","India","United Arab Emirates","Other"];
const NIG_STATES=["Lagos","Abuja FCT","Kano","Kaduna","Rivers","Oyo","Enugu","Delta","Borno","Ogun","Imo","Anambra","Other"];
async function go(e:any){e.preventDefault();
if(!f.n||!f.id||!f.e||!f.p||!f.ins||!f.dob||!f.g||!f.country||!f.state||!f.city) return setMsg("⚠️ Fill all * fields including Address");
if(needG&&(!f.gn||!f.gp||!f.gc)) return setMsg("Guardian REQUIRED for under 15");
if(needH&&(!f.hn||!f.hp||!f.hc)) return setMsg("Husband Consent REQUIRED");
if(needGu&&(!f.gan||!f.gap)) return setMsg("Guarantor REQUIRED");
sessionStorage.setItem("tooris_face1","verified"); sessionStorage.setItem("tooris_verified_role",f.role);
setMsg("✅ Verified... Redirecting to Gateway"); setTimeout(()=>location.href="/gateway",700);}
const filled=[f.n,f.id,f.e,f.p,f.ins,f.dob,f.g,f.country,f.state,f.city].filter(Boolean).length; const pct=Math.round(filled/10*100);
return <main style={{padding:12,maxWidth:420,margin:"0 auto",fontFamily:"system-ui",background:"linear-gradient(180deg,#0f172a 0%,#1e3a8a 180px,#f8fafc 180px)",minHeight:"100vh"}}>
<div style={{padding:"18px 6px 10px",color:"#fff"}}><div style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:46,height:46,borderRadius:14,background:"linear-gradient(135deg,#38bdf8,#a78bfa)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,boxShadow:"0 8px 20px rgba(0,0,0,.3)"}}>✦</div><div><div style={{fontWeight:900,fontSize:18,lineHeight:1}}>TOORIS</div><div style={{fontSize:10,opacity:.8,letterSpacing:1.5}}>ADVANCE LEARNING • INTERNATIONAL</div></div><span style={{marginLeft:"auto",background:"#22c55e",fontSize:9,padding:"4px 8px",borderRadius:99,fontWeight:800}}>● LIVE</span></div><h1 style={{fontSize:24,margin:"18px 0 4px",fontWeight:900}}>Identity Verification</h1><p style={{fontSize:12,opacity:.8,margin:0}}>Secure • AI Checked • International Standard • Trusted by Schools Worldwide 🌍</p><div style={{background:"rgba(255,255,255,.2)",height:8,borderRadius:99,marginTop:14,overflow:"hidden"}}><div style={{width:pct+"%",height:"100%",background:"#22c55e",borderRadius:99,transition:".3s"}}/></div><p style={{fontSize:10,margin:"6px 0 0"}}>{pct}% Complete — {cur.icon} {cur.name} • {cur.d}</p></div>
<div style={CARD}>
<div style={SEC}>👤 1. Personal Identity</div>
<label style={L}>Full Name *</label><input style={I} placeholder="e.g. Aisha Bello Musa" value={f.n} onChange={e=>s("n",e.target.value)}/>
<div style={SEC}>🪪 2. ID - What is this ADM Box?</div>
<div style={{background:"#eff6ff",padding:10,borderRadius:12,fontSize:11,lineHeight:1.5,marginBottom:10}}><b>💡 ADM Box = Your ID Number Box</b><br/>First choose ID TYPE, then type that number in the box beside it.<br/>Example: If you choose <b>Admission Number</b>, type your Admission No. there.</div>
<div style={G}><div><label style={L}>ID Type *</label><select style={I} value={f.t} onChange={e=>s("t",e.target.value)}><option>Admission Number</option><option>Registration Number</option><option>Student ID</option><option>Staff ID</option><option>National ID (NIN)</option><option>Passport Number</option><option>Voter Card</option></select></div><div><label style={L}>ID Number *</label><input style={I} placeholder="Type your ID No." value={f.id} onChange={e=>s("id",e.target.value)}/></div></div>
{f.t&&<p style={{fontSize:11,background:"#f8fafc",padding:8,borderRadius:8,margin:"0 0 10px"}}>ℹ️ {IDHELP[f.t]}</p>}
<div style={G}><div><label style={L}>Email *</label><input style={I} placeholder="you@email.com" value={f.e} onChange={e=>s("e",e.target.value)}/></div><div><label style={L}>Phone *</label><input style={I} placeholder="+234..." value={f.p} onChange={e=>s("p",e.target.value)}/></div></div>
<label style={L}>Institution / School *</label><input style={I} placeholder="e.g. Tooris Advance College" value={f.ins} onChange={e=>s("ins",e.target.value)}/>
<label style={L}>Portal / Role * — Choose ONE Only</label><select style={I} value={f.role} onChange={e=>s("role",e.target.value)}>{ROLES.map(r=><option key={r.name} value={r.name}>{r.icon} {r.name} — {r.d}</option>)}</select>
<div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{ROLES.slice(0,4).map(r=><button key={r.name} type="button" onClick={()=>s("role",r.name)} style={{border:f.role===r.name?"2px solid #2563eb":"1px solid #e2e8f0",background:f.role===r.name?"#eff6ff":"#fff",borderRadius:99,padding:"6px 10px",fontSize:11,fontWeight:700}}>{r.icon} {r.name}</button>)}</div>
<div style={{...G,marginTop:10}}><div><label style={L}>Status</label><select style={I} value={f.st} onChange={e=>s("st",e.target.value)}><option>New Account</option><option>Existing Account</option></select></div><div><label style={L}>Date of Birth *</label><input style={I} type="date" value={f.dob} onChange={e=>s("dob",e.target.value)}/></div></div>
{f.dob&&<p style={{fontSize:12}}>Age: <b>{age} years</b> {needG?<span style={{color:"red",fontWeight:700}}>• Guardian REQUIRED (Below 15)</span>:<span style={{color:"green"}}>• OK</span>}</p>}
<div style={G}><div><label style={L}>Gender *</label><select style={I} value={f.g} onChange={e=>s("g",e.target.value)}><option value="">Select Gender</option><option>Man / Male</option><option>Woman / Female</option></select></div><div><label style={L}>Marital Status</label><select style={I} value={f.m} onChange={e=>s("m",e.target.value)}><option>Single</option><option>Married</option><option>Divorced</option><option>Widowed</option></select></div></div>
<div style={SEC}>📍 3. Full Address - Country / State / City / LGA</div>
<div style={G}><div><label style={L}>Country *</label><select style={I} value={f.country} onChange={e=>s("country",e.target.value)}>{COUNTRIES.map(c=><option key={c}>{c}</option>)}</select></div><div><label style={L}>State / Province *</label>{f.country==="Nigeria"?<select style={I} value={f.state} onChange={e=>s("state",e.target.value)}><option value="">Select State</option>{NIG_STATES.map(c=><option key={c}>{c}</option>)}</select>:<input style={I} placeholder="Type your State" value={f.state} onChange={e=>s("state",e.target.value)}/>}</div></div>
<div style={G}><div><label style={L}>City / Town *</label><input style={I} placeholder="e.g. Ikeja" value={f.city} onChange={e=>s("city",e.target.value)}/></div><div><label style={L}>Local Govt (LGA)</label><input style={I} placeholder="e.g. Ikeja LGA" value={f.lga} onChange={e=>s("lga",e.target.value)}/></div></div>
<label style={L}>Street Address</label><textarea style={{...I,height:52}} placeholder="House No, Street Name, Area..." value={f.addr} onChange={e=>s("addr",e.target.value)}/>
<div style={SEC}>🛡️ 4. Safety & Guarantor</div>
{needG&&<div style={{background:"#fffbeb",padding:12,borderRadius:12,border:"2px solid #f59e0b",marginBottom:10}}><b>👨‍👧 Guardian - Below 15 Years - REQUIRED</b><input style={I} placeholder="Guardian Full Name *" value={f.gn} onChange={e=>s("gn",e.target.value)}/><input style={I} placeholder="Guardian Phone *" value={f.gp} onChange={e=>s("gp",e.target.value)}/><label style={{fontSize:12}}><input type="checkbox" checked={f.gc} onChange={e=>s("gc",e.target.checked)}/> I am Guardian & I give Permission *</label></div>}
{needH&&<div style={{background:"#eff6ff",padding:12,borderRadius:12,border:"2px solid #3b82f6",marginBottom:10}}><b>💍 Husband Consent - REQUIRED</b><input style={I} placeholder="Husband Full Name *" value={f.hn} onChange={e=>s("hn",e.target.value)}/><input style={I} placeholder="Husband Phone *" value={f.hp} onChange={e=>s("hp",e.target.value)}/><label style={{fontSize:12}}><input type="checkbox" checked={f.hc} onChange={e=>s("hc",e.target.checked)}/> Husband gives Consent *</label></div>}
<label style={L}>Do you have a Guarantor?</label><select style={I} value={f.hasG} onChange={e=>s("hasG",e.target.value)}><option>No</option><option>Yes</option></select>
{needGu&&<div><input style={I} placeholder="Guarantor Full Name *" value={f.gan} onChange={e=>s("gan",e.target.value)}/><input style={I} placeholder="Guarantor Phone *" value={f.gap} onChange={e=>s("gap",e.target.value)}/></div>}
<button onClick={go} style={{width:"100%",padding:15,background:"linear-gradient(135deg,#0f172a,#2563eb)",color:"#fff",border:"none",borderRadius:14,fontWeight:800,fontSize:15,marginTop:8}}>Verify Identity →</button>
<p style={{textAlign:"center",fontSize:12,color:"red",fontWeight:700}}>{msg}</p>
<p style={{textAlign:"center",fontSize:10,color:"#94a3b8"}}>🔒 Your data is encrypted • Used only for school verification • TOORIS Advance Learning International</p>
</div>
<button type="button" onClick={()=>setOpen(!open)} style={{position:"fixed",right:16,bottom:16,width:52,height:52,borderRadius:99,border:"none",background:"#0f172a",color:"#fff",fontSize:20,boxShadow:"0 10px 25px rgba(0,0,0,.3)",zIndex:50}}>{open?"✕":"›"}</button>
{open&&<div style={{position:"fixed",right:14,bottom:76,background:"#fff",border:"1px solid #e2e8f0",borderRadius:18,padding:10,boxShadow:"0 10px 30px rgba(0,0,0,.2)",display:"flex",flexDirection:"column",gap:6,zIndex:50,maxHeight:300,overflow:"auto"}}>{ROLES.map(r=><button key={r.name} type="button" onClick={()=>{s("role",r.name);setOpen(false)}} style={{display:"flex",alignItems:"center",gap:8,border:f.role===r.name?"2px solid #2563eb":"1px solid #e2e8f0",background:"#fff",borderRadius:99,padding:"6px 10px 6px 6px",fontSize:12,fontWeight:700,textAlign:"left"}}><span style={{width:30,height:30,borderRadius:99,background:r.c,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>{r.icon}</span>{r.name}<span style={{fontSize:9,color:"#94a3b8",fontWeight:400}}>{r.d}</span></button>)}</div>}
</main>}
