"use client";
import { useState } from "react";
export default function P1(){
const [f,setF]=useState<any>({n:"",t:"Admission Number",id:"",e:"",p:"",ins:"",role:"Student",st:"New Account",dob:"",g:"",m:"Single",gn:"",gp:"",gc:false,hn:"",hp:"",hc:false,hasG:"No",gan:"",gap:"",country:"Nigeria",state:"",city:"",lga:"",addr:""});
const [msg,setMsg]=useState(""); const [help,setHelp]=useState<string|null>(null); const [focus,setFocus]=useState("");
const s=(k:string,v:any)=>setF((p:any)=>({...p,[k]:v}));
const age=f.dob?new Date().getFullYear()-new Date(f.dob).getFullYear():0;
const needG=f.dob&&age<15, needH=f.g==="Woman / Female"&&f.m==="Married", needGu=f.hasG==="Yes";
const HELP:any={
general:"HOW TO USE\n\n1. Fill top to bottom.\n2. * = must fill.\n3. Press ? beside any box for help.\n4. Choose ONE Role only.\n5. Press Verify Identity.",
n:"FULL NAME\n\nType full name exactly as on school / ID record.\nExample: Aisha Bello Musa\n\nObservation: Do not use nickname.",
t:"ID TYPE\n\nChoose your ID type. Most students choose Admission Number.",
id:"ID NUMBER / ADM BOX\n\nThis is the NUMBER of the ID Type you chose above.\n\n• Admission Number -> Type Admission No. Example: ADM-2024-001\n• Registration Number -> Type Reg No.\n• Student ID -> Type ID Card No.\n• NIN -> Type 11-digit NIN\n\nObservation: Check admission letter / ID card. Do not add spaces.",
e:"EMAIL\n\nType active email you can open now.",
p:"PHONE\n\nType active phone with country code. Example: +234 800 000 0000",
ins:"INSTITUTION\n\nType your school / university name in full.",
role:"PORTAL / ROLE\n\nChoose ONE only. Wrong role = wrong dashboard.",
st:"STATUS\n\nNew Account = First time.\nExisting Account = Verified before.",
dob:"DATE OF BIRTH\n\nPick real date of birth. If below 15, Guardian section appears.",
g:"GENDER\n\nSelect as on your ID.",
m:"MARITAL STATUS\n\nIf Woman + Married, Husband Consent appears.",
country:"COUNTRY\n\nSelect country where you live now.",
state:"STATE\n\nSelect your state. If not Nigeria, type your state.",
city:"CITY / TOWN\n\nType your city. Example: Gombe",
lga:"LGA\n\nType Local Govt Area. Example: Gombe LGA.",
addr:"STREET ADDRESS\n\nHouse No, Street, Area.",
guarantor:"GUARANTOR\n\nSomeone who knows you and can confirm you. Must be adult.",
guardian:"GUARDIAN - BELOW 15\n\nParent must approve. Type name + phone and tick permission.",
husband:"HUSBAND CONSENT\n\nFor married women, husband must approve.",
};
const baseI=(k:string)=>({display:"block",width:"100%",padding:"15px 16px",margin:"7px 0 14px",border:focus===k?"2px solid #2563eb":"1.5px solid #e2e8f0",borderRadius:14,background:focus===k?"#fff":"#f8fafc",color:"#0f172a",fontSize:14.5,boxSizing:"border-box",outline:"none",transition:"all .2s",boxShadow:focus===k?"0 0 0 4px rgba(37,99,235,.10)":"none"} as any);
const L={fontWeight:700,fontSize:11,letterSpacing:.8,color:"#475569",textTransform:"uppercase",display:"flex",alignItems:"center",gap:6} as any;
const G={display:"grid",gridTemplateColumns:"1fr 1fr",gap:12} as any;
const ROLES=[
{name:"Student",icon:"🎓"},
{name:"Teacher",icon:"👩‍🏫"},
{name:"Parent",icon:"👨‍👩‍👧"},
{name:"Staff",icon:"🏫"},
{name:"Institution",icon:"🏛️"},
{name:"Business",icon:"💼"},
{name:"Superior (Founder)",icon:"👑"},
{name:"Super (F Assistant)",icon:"🤖"},
];
const COUNTRIES=["Nigeria","Ghana","Kenya","South Africa","United Kingdom","United States","Canada","India","United Arab Emirates","Other"];
const NIG_STATES=["Lagos","Abuja FCT","Kano","Kaduna","Rivers","Oyo","Enugu","Delta","Borno","Ogun","Imo","Anambra","Bauchi","Gombe","Other"];
function Field({label,hk,children}:any){return <div><label style={L}>{label} <button type="button" onClick={()=>setHelp(hk)} style={{width:19,height:19,borderRadius:99,border:"1px solid #cbd5e1",background:"#fff",color:"#2563eb",fontSize:11,fontWeight:900,lineHeight:1,boxShadow:"0 1px 3px rgba(0,0,0,.08)"}}>?</button></label>{children}</div>}
function Inp(props:any){const k=props.k; return <input {...props} style={baseI(k)} onFocus={()=>setFocus(k)} onBlur={()=>setFocus("")}/>}
async function go(e:any){e.preventDefault();
if(!f.n||!f.id||!f.e||!f.p||!f.ins||!f.dob||!f.g||!f.country||!f.state||!f.city) return setMsg("Please fill all * fields");
if(needG&&(!f.gn||!f.gp||!f.gc)) return setMsg("Guardian REQUIRED for under 15");
if(needH&&(!f.hn||!f.hp||!f.hc)) return setMsg("Husband Consent REQUIRED");
if(needGu&&(!f.gan||!f.gap)) return setMsg("Guarantor REQUIRED");
sessionStorage.setItem("face1","verified"); sessionStorage.setItem("verified_role",f.role);
setMsg("Verified... Redirecting"); setTimeout(()=>location.href="/gateway",700);}
return <main style={{padding:0,maxWidth:440,margin:"0 auto",fontFamily:"-apple-system,BlinkMacSystemFont,system-ui,sans-serif",background:"#eef2f7",minHeight:"100vh"}}>
<div style={{height:4,background:"linear-gradient(90deg,#2563eb,#06b6d4,#a78bfa,#f59e0b)"}}/>
<div style={{padding:"20px 18px 8px",display:"flex",alignItems:"center",justifyContent:"space-between"}}><div><h1 style={{fontSize:24,margin:0,fontWeight:900,color:"#0f172a",letterSpacing:-.5}}>Identity Verification</h1><div style={{width:36,height:3,background:"#2563eb",borderRadius:99,marginTop:8}}/></div><button onClick={()=>setHelp("general")} style={{width:34,height:34,borderRadius:99,border:"1px solid #e2e8f0",background:"#fff",color:"#2563eb",fontSize:16,fontWeight:900,boxShadow:"0 2px 8px rgba(0,0,0,.06)"}}>?</button></div>
<div style={{padding:"10px 14px 22px"}}>
<div style={{background:"#fff",borderRadius:24,padding:20,boxShadow:"0 16px 40px rgba(15,23,42,.08), 0 2px 8px rgba(15,23,42,.04)",border:"1px solid #fff"}}>
<Field label="Full Name *" hk="n"><Inp k="n" placeholder="Full Name" value={f.n} onChange={(e:any)=>s("n",e.target.value)}/></Field>
<Field label="ID Type *" hk="t"><select style={baseI("t")} value={f.t} onFocus={()=>setFocus("t")} onBlur={()=>setFocus("")} onChange={e=>s("t",e.target.value)}><option>Admission Number</option><option>Registration Number</option><option>Student ID</option><option>Staff ID</option><option>National ID (NIN)</option><option>Passport Number</option><option>Voter Card</option></select></Field>
<Field label="ID Number *" hk="id"><Inp k="id" placeholder={"Type your "+f.t} value={f.id} onChange={(e:any)=>s("id",e.target.value)}/></Field>
<div style={G}><Field label="Email *" hk="e"><Inp k="e" placeholder="Email" value={f.e} onChange={(e:any)=>s("e",e.target.value)}/></Field><Field label="Phone *" hk="p"><Inp k="p" placeholder="+234..." value={f.p} onChange={(e:any)=>s("p",e.target.value)}/></Field></div>
<Field label="Institution *" hk="ins"><Inp k="ins" placeholder="Institution" value={f.ins} onChange={(e:any)=>s("ins",e.target.value)}/></Field>
<Field label="Portal / Role * — One Only" hk="role"><select style={baseI("role")} value={f.role} onFocus={()=>setFocus("role")} onBlur={()=>setFocus("")} onChange={e=>s("role",e.target.value)}>{ROLES.map(r=><option key={r.name} value={r.name}>{r.icon} {r.name}</option>)}</select></Field>
<div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:6}}>{ROLES.slice(0,4).map(r=><button key={r.name} type="button" onClick={()=>s("role",r.name)} style={{border:f.role===r.name?"2px solid #2563eb":"1px solid #e2e8f0",background:f.role===r.name?"#eff6ff":"#f8fafc",borderRadius:99,padding:"8px 12px",fontSize:12.5,fontWeight:700,boxShadow:f.role===r.name?"0 4px 12px rgba(37,99,235,.15)":"none"}}>{r.icon} {r.name}</button>)}</div>
<div style={{...G,marginTop:12}}><Field label="Status" hk="st"><select style={baseI("st")} value={f.st} onFocus={()=>setFocus("st")} onBlur={()=>setFocus("")} onChange={e=>s("st",e.target.value)}><option>New Account</option><option>Existing Account</option></select></Field><Field label="Date of Birth *" hk="dob"><input style={baseI("dob")} type="date" value={f.dob} onFocus={()=>setFocus("dob")} onBlur={()=>setFocus("")} onChange={e=>s("dob",e.target.value)}/></Field></div>
{f.dob&&<p style={{fontSize:12.5,background:"#f8fafc",padding:"9px 12px",borderRadius:10,margin:"0 0 12px"}}>Age: <b>{age} years</b> {needG?<span style={{color:"#dc2626",fontWeight:700}}> • Guardian REQUIRED</span>:<span style={{color:"#16a34a"}}> • OK</span>}</p>}
<div style={G}><Field label="Gender *" hk="g"><select style={baseI("g")} value={f.g} onFocus={()=>setFocus("g")} onBlur={()=>setFocus("")} onChange={e=>s("g",e.target.value)}><option value="">Select</option><option>Man / Male</option><option>Woman / Female</option></select></Field><Field label="Marital Status" hk="m"><select style={baseI("m")} value={f.m} onFocus={()=>setFocus("m")} onBlur={()=>setFocus("")} onChange={e=>s("m",e.target.value)}><option>Single</option><option>Married</option><option>Divorced</option><option>Widowed</option></select></Field></div>
<div style={{height:1,background:"#f1f5f9",margin:"8px 0 14px"}}/>
<div style={G}><Field label="Country *" hk="country"><select style={baseI("country")} value={f.country} onFocus={()=>setFocus("country")} onBlur={()=>setFocus("")} onChange={e=>s("country",e.target.value)}>{COUNTRIES.map(c=><option key={c}>{c}</option>)}</select></Field><Field label="State *" hk="state">{f.country==="Nigeria"?<select style={baseI("state")} value={f.state} onFocus={()=>setFocus("state")} onBlur={()=>setFocus("")} onChange={e=>s("state",e.target.value)}><option value="">Select State</option>{NIG_STATES.map(c=><option key={c}>{c}</option>)}</select>:<input style={baseI("state")} placeholder="Your State" value={f.state} onFocus={()=>setFocus("state")} onBlur={()=>setFocus("")} onChange={e=>s("state",e.target.value)}/>}</Field></div>
<div style={G}><Field label="City / Town *" hk="city"><Inp k="city" placeholder="City" value={f.city} onChange={(e:any)=>s("city",e.target.value)}/></Field><Field label="Local Govt (LGA)" hk="lga"><Inp k="lga" placeholder="LGA" value={f.lga} onChange={(e:any)=>s("lga",e.target.value)}/></Field></div>
<Field label="Street Address" hk="addr"><textarea style={{...baseI("addr"),height:58,resize:"none"}} placeholder="House No, Street, Area..." value={f.addr} onFocus={()=>setFocus("addr")} onBlur={()=>setFocus("")} onChange={e=>s("addr",e.target.value)}/></Field>
<div style={{height:1,background:"#f1f5f9",margin:"4px 0 14px"}}/>
{needG&&<div style={{background:"#fffbeb",padding:14,borderRadius:16,border:"1.5px solid #fde68a",marginBottom:12}}><Field label="Guardian — Below 15 — Required" hk="guardian"><></></Field><Inp k="gn" placeholder="Guardian Full Name *" value={f.gn} onChange={(e:any)=>s("gn",e.target.value)}/><Inp k="gp" placeholder="Guardian Phone *" value={f.gp} onChange={(e:any)=>s("gp",e.target.value)}/><label style={{fontSize:12.5,fontWeight:600}}><input type="checkbox" checked={f.gc} onChange={e=>s("gc",e.target.checked)}/> Guardian Permission *</label></div>}
{needH&&<div style={{background:"#eff6ff",padding:14,borderRadius:16,border:"1.5px solid #bfdbfe",marginBottom:12}}><Field label="Husband Consent — Required" hk="husband"><></></Field><Inp k="hn" placeholder="Husband Full Name *" value={f.hn} onChange={(e:any)=>s("hn",e.target.value)}/><Inp k="hp" placeholder="Husband Phone *" value={f.hp} onChange={(e:any)=>s("hp",e.target.value)}/><label style={{fontSize:12.5,fontWeight:600}}><input type="checkbox" checked={f.hc} onChange={e=>s("hc",e.target.checked)}/> Husband Consent *</label></div>}
<Field label="Do You Have a Guarantor?" hk="guarantor"><select style={baseI("hasG")} value={f.hasG} onFocus={()=>setFocus("hasG")} onBlur={()=>setFocus("")} onChange={e=>s("hasG",e.target.value)}><option>No</option><option>Yes</option></select></Field>
{needGu&&<div><Inp k="gan" placeholder="Guarantor Full Name *" value={f.gan} onChange={(e:any)=>s("gan",e.target.value)}/><Inp k="gap" placeholder="Guarantor Phone *" value={f.gap} onChange={(e:any)=>s("gap",e.target.value)}/></div>}
<button onClick={go} style={{width:"100%",padding:17,background:"linear-gradient(135deg,#0f172a 0%,#2563eb 100%)",color:"#fff",border:"none",borderRadius:15,fontWeight:800,fontSize:15.5,marginTop:8,boxShadow:"0 10px 24px rgba(37,99,235,.30)",letterSpacing:.2}}>Verify Identity →</button>
<p style={{textAlign:"center",fontSize:12.5,color:"#dc2626",fontWeight:700,minHeight:16}}>{msg}</p>
</div>
</div>
{help&&<div onClick={()=>setHelp(null)} style={{position:"fixed",inset:0,background:"rgba(15,23,42,.55)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:100}}><div onClick={e=>e.stopPropagation()} style={{background:"#fff",width:"100%",maxWidth:440,borderRadius:"24px 24px 0 0",padding:22,maxHeight:"78vh",overflow:"auto",boxShadow:"0 -10px 40px rgba(0,0,0,.2)"}}><div style={{width:40,height:4,background:"#e2e8f0",borderRadius:99,margin:"0 auto 16px"}}/><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><b style={{fontSize:17}}>Help</b><button onClick={()=>setHelp(null)} style={{width:32,height:32,borderRadius:99,border:"none",background:"#f1f5f9",fontSize:16}}>✕</button></div><p style={{whiteSpace:"pre-line",fontSize:14.5,lineHeight:1.75,color:"#334155",marginTop:14}}>{HELP[help]}</p><button onClick={()=>setHelp(null)} style={{width:"100%",padding:14,background:"#0f172a",color:"#fff",border:"none",borderRadius:14,fontWeight:800,marginTop:14}}>Got It</button></div></div>}
</main>}
