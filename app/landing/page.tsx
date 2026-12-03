"use client";
import { useState, useEffect } from "react";

export default function Landing(){
  const [view,setView]=useState("home");
  const [login,setLogin]=useState("");
  const [pass,setPass]=useState("");
  const [p1Login,setP1Login]=useState("");
  const [p1Pass,setP1Pass]=useState("");
  const [purpose,setPurpose]=useState("Study");
  const [role,setRole]=useState("Student / Member");
  const [school,setSchool]=useState("Gombe State University");
  const [vCode,setVCode]=useState("");
  const [vTyped,setVTyped]=useState("");
  const [err,setErr]=useState("");
  const [msg,setMsg]=useState("");

  useEffect(()=>{
    setP1Login(localStorage.getItem("tooris_p1_login")||"");
    setP1Pass(localStorage.getItem("tooris_p1_pass")||"");
    setVCode(Math.floor(100000+Math.random()*900000).toString());
  },[]);

  const inp={display:"block",width:"100%",padding:14,margin:"8px 0",borderRadius:12,border:"1.5px solid #e2e8f0",boxSizing:"border-box",fontSize:15} as any;
  const sel={...inp,background:"#fff"} as any;
  const btnG={width:"100%",padding:14,background:"#16a34a",color:"#fff",border:"none",borderRadius:12,fontWeight:800} as any;
  const btnB={width:"100%",padding:14,background:"#2563eb",color:"#fff",border:"none",borderRadius:12,fontWeight:800} as any;
  const btnBack={width:"100%",padding:12,background:"#f1f5f9",border:"none",borderRadius:12,marginTop:8} as any;
  const roles=["Student / Member","Business Owner","Admin","Accountant","Security Personnel","Manager","Founder"];
  const needsCode = purpose==="Join Institution";
  const isHierarchy = ["Admin","Accountant","Security Personnel","Manager","Founder"].includes(role);

  const doLogin=()=>{
    setErr("");
    if(!login.trim() || !pass){ setErr("Enter Number/Email + Password. Only those 2 fields."); return; }
    if(p1Login && login.trim()===p1Login){
      if(pass!==p1Pass){ setErr("This Number/Email matches your P1 account. Password must match P1 password."); return; }
    }
    localStorage.setItem("tooris_login",login.trim());
    setMsg("Login OK. Welcome back.");
    setView("market");
  };

  const doCreate=()=>{
    setErr("");
    if(!login.trim() || !pass){ setErr("Enter Number/Email + Password."); return; }
    if(pass.length<4){ setErr("Password must be at least 4 characters."); return; }
    if(p1Login && login.trim()===p1Login && isHierarchy && pass===p1Pass){
      setErr("Same account as P1 but role is "+role+". Password MUST be different from P1 password. Use a new password for this role.");
      return;
    }
    if(needsCode){
      if(vTyped.trim()!==vCode){ setErr("Wrong Institution Verification Code. Code for "+school+" is "+vCode+" - type it to join."); return; }
    }
    localStorage.setItem("tooris_login",login.trim());
    localStorage.setItem("tooris_role",role);
    localStorage.setItem("tooris_purpose",purpose);
    setView("done");
  };

  if(view==="create"){
    return (
      <main style={{padding:20,fontFamily:"system-ui",maxWidth:480,margin:"0 auto"}}>
        <h1 style={{margin:0}}>Create New Account</h1>
        <p style={{fontSize:13,color:"#64748b"}}>Login info = only Number/Email + Password. No other fields.</p>
        <label style={{fontSize:12,fontWeight:800}}>NUMBER / EMAIL</label>
        <input value={login} onChange={e=>{setLogin(e.target.value); setErr("");}} placeholder="Phone number or Email" style={inp}/>
        <label style={{fontSize:12,fontWeight:800}}>PASSWORD</label>
        <input value={pass} onChange={e=>{setPass(e.target.value); setErr("");}} type="password" placeholder="Create Password" style={inp}/>
        <label style={{fontSize:12,fontWeight:800}}>PURPOSE</label>
        <select value={purpose} onChange={e=>{setPurpose(e.target.value); setErr("");}} style={sel}><option>Study</option><option>Business</option><option>Other</option><option>Join Institution</option></select>
        <label style={{fontSize:12,fontWeight:800}}>ROLE / HIERARCHY</label>
        <select value={role} onChange={e=>{setRole(e.target.value); setErr("");}} style={sel}>{roles.map(r=><option key={r}>{r}</option>)}</select>
        {isHierarchy && p1Login && login.trim()===p1Login && <p style={{fontSize:12,color:"#dc2626",fontWeight:700}}>⚠️ Same account as P1 + Role {role} → Password MUST be different from P1 password.</p>}
        {needsCode && (
          <div style={{background:"#fef3c7",padding:14,borderRadius:12}}>
            <b>Join Institution - Verification Required</b>
            <label style={{fontSize:12,fontWeight:800}}>SELECT INSTITUTION</label>
            <select value={school} onChange={e=>setSchool(e.target.value)} style={sel}><option>Gombe State University</option><option>FCE Gombe</option><option>Gombe Secondary School</option></select>
            <p style={{fontSize:13}}>Verification Code for {school}: <b style={{fontSize:20,letterSpacing:3}}>{vCode}</b></p>
            <input value={vTyped} onChange={e=>setVTyped(e.target.value.replace(/[^0-9]/g,"").slice(0,6))} placeholder="Enter 6-digit institution code" inputMode="numeric" style={inp}/>
          </div>
        )}
        {!needsCode && <p style={{fontSize:12,color:"#16a34a",fontWeight:700}}>✓ Purpose = {purpose} — No verification code needed.</p>}
        {err && <p style={{fontSize:13,color:"#dc2626",fontWeight:700}}>{err}</p>}
        <button onClick={doCreate} style={btnG}>Create Account</button>
        <button onClick={()=>setView("home")} style={btnBack}>Back</button>
      </main>
    );
  }

  if(view==="login"){
    return (
      <main style={{padding:20,fontFamily:"system-ui",maxWidth:480,margin:"0 auto"}}>
        <h1 style={{margin:0}}>Continue To Account</h1>
        <p style={{fontSize:13,color:"#64748b"}}>Old account. If Number/Email matches P1, password must match P1.</p>
        <label style={{fontSize:12,fontWeight:800}}>NUMBER / EMAIL</label>
        <input value={login} onChange={e=>{setLogin(e.target.value); setErr("");}} placeholder="Phone number or Email" style={inp}/>
        <label style={{fontSize:12,fontWeight:800}}>PASSWORD</label>
        <input value={pass} onChange={e=>{setPass(e.target.value); setErr("");}} type="password" placeholder="Password" style={inp}/>
        {p1Login && <p style={{fontSize:12,color:"#64748b"}}>P1 account saved: {p1Login} — if you use this, password must match P1.</p>}
        {err && <p style={{fontSize:13,color:"#dc2626",fontWeight:700}}>{err}</p>}
        <button onClick={doLogin} style={btnB}>Login</button>
        <button onClick={()=>setView("home")} style={btnBack}>Back</button>
      </main>
    );
  }

  if(view==="done"){
    return (
      <main style={{padding:20,fontFamily:"system-ui",maxWidth:480,margin:"0 auto",textAlign:"center"}}>
        <h1>Account Created ✅</h1>
        <p>{login} • Role: {role} • Purpose: {purpose} {needsCode?`• Joined: ${school}`:""}</p>
        <button onClick={()=>setView("market")} style={{padding:14,background:"#2563eb",color:"#fff",border:"none",borderRadius:12,fontWeight:800}}>Go to Market</button>
      </main>
    );
  }

  if(view==="market"){
    return (
      <main style={{padding:20,fontFamily:"system-ui",maxWidth:640,margin:"0 auto"}}>
        <h1>TOORIS Market</h1>
        <p>Logged in as {login||"you"} • Role: {role}</p>
        <p>{msg}</p>
        <div style={{background:"#fff",padding:16,borderRadius:16,border:"1px solid #e2e8f0"}}>Gombe Rice Mill - Wholesale Rice<br/>Gombe State University - Admission Announcement</div>
        <button onClick={()=>setView("home")} style={{marginTop:12,padding:12,background:"#f1f5f9",border:"none",borderRadius:12}}>Back to Landing</button>
      </main>
    );
  }

  return (
    <main style={{padding:16,maxWidth:640,margin:"0 auto",fontFamily:"system-ui",background:"#eef2f7",minHeight:"100vh"}}>
      <div style={{background:"#0f172a",borderRadius:20,padding:20,color:"#fff"}}>
        <h1 style={{fontSize:26,fontWeight:900,margin:0}}>TOORIS</h1>
        <p style={{fontSize:13,opacity:0.8}}>Official Landing Page - General Market. Login = Number/Email + Password only.</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:14}}>
          <button onClick={()=>{setView("create"); setErr("");}} style={{padding:14,borderRadius:14,fontWeight:800,border:"none",color:"#fff",background:"#16a34a"}}>CREATE NEW ACCOUNT</button>
          <button onClick={()=>{setView("login"); setErr("");}} style={{padding:14,borderRadius:14,fontWeight:800,border:"none",color:"#fff",background:"#2563eb"}}>CONTINUE TO ACCOUNT</button>
        </div>
      </div>
      <div style={{background:"#fff",borderRadius:16,padding:16,border:"1px solid #e2e8f0",marginTop:14}}>
        <h2 style={{fontSize:14,fontWeight:900,margin:0}}>How it works</h2>
        <p style={{fontSize:13}}>• Old account + same Number/Email as P1 → Password must match P1<br/>• New: Study / Business / Other → No code<br/>• New: Join Institution → 6-digit Verification Code required<br/>• Same account + Admin / Accountant / Security / Founder → Password must be DIFFERENT from P1</p>
      </div>
    </main>
  );
}
