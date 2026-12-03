"use client"; import {useState} from "react";
export default function FaceOne(){
const [f,setF]=useState({fullName:"",idType:"REG",idNumber:"",email:"",phone:"",institution:"",category:"Student",role:"",accountType:"NEW"});
const [msg,setMsg]=useState("");
const submit=()=>{ if(!f.fullName||!f.idNumber||!f.email||!f.phone||!f.institution){setMsg("Fill all fields");return;} localStorage.setItem("tooris_face1",JSON.stringify(f)); setMsg("Verifying..."); setTimeout(()=>{window.location.href="/face-two"},1000); };
return <main style={{padding:20,maxWidth:600,margin:"auto",fontFamily:"sans-serif"}}><h1>Identity Verification</h1><p>Step 1 of 3</p>
<input placeholder="Full Name" style={{display:"block",width:"100%",padding:12,margin:"8px 0"}} onChange={e=>setF({...f,fullName:e.target.value})}/>
<div><label><input type="radio" checked={f.idType==="REG"} onChange={()=>setF({...f,idType:"REG"})}/> Registration Number </label><label><input type="radio" checked={f.idType==="ADMISSION"} onChange={()=>setF({...f,idType:"ADMISSION"})}/> Admission Number</label></div>
<input placeholder="Registration / Admission Number" style={{display:"block",width:"100%",padding:12,margin:"8px 0"}} onChange={e=>setF({...f,idNumber:e.target.value})}/>
<input placeholder="Email" style={{display:"block",width:"100%",padding:12,margin:"8px 0"}} onChange={e=>setF({...f,email:e.target.value})}/>
<input placeholder="Telephone" style={{display:"block",width:"100%",padding:12,margin:"8px 0"}} onChange={e=>setF({...f,phone:e.target.value})}/>
<input placeholder="Institution" style={{display:"block",width:"100%",padding:12,margin:"8px 0"}} onChange={e=>setF({...f,institution:e.target.value})}/>
<select style={{display:"block",width:"100%",padding:12,margin:"8px 0"}} onChange={e=>setF({...f,category:e.target.value})}><option>Student</option><option>Parent</option><option>Teacher</option><option>Staff</option></select>
<input placeholder="Requested Role" style={{display:"block",width:"100%",padding:12,margin:"8px 0"}} onChange={e=>setF({...f,role:e.target.value})}/>
<div><label><input type="radio" checked={f.accountType==="NEW"} onChange={()=>setF({...f,accountType:"NEW"})}/> New Account </label><label><input type="radio" checked={f.accountType==="EXISTING"} onChange={()=>setF({...f,accountType:"EXISTING"})}/> Existing Account</label></div>
<button onClick={submit} style={{width:"100%",padding:14,background:"#000",color:"#fff",borderRadius:8,marginTop:10}}>Verify Identity →</button><p>{msg}</p></main>}
