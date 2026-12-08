"use client"; import {useState} from "react";
export default function OwnerLogin(){
const [email,setEmail]=useState(""); const [code,setCode]=useState(""); const [msg,setMsg]=useState("");
const login=()=>{ if(email.toLowerCase()==="yubuinduedirisubolackmamerika@gmail.com" && code.length>=10){ localStorage.setItem("tooris_owner", JSON.stringify({name:"Idirisu Bolack Yubuindu", email, role:"OWNER", level:6, status:"APPROVED", title:"OS", reg:"001", admission:"001", phone:"08160861381", access:"FULL"})); setMsg("Supreme Access Granted ✅"); setTimeout(()=>{window.location.href="/face-three"},800); } else { setMsg("Access Denied - Owner Only"); } };
return <main style={{padding:20,maxWidth:500,margin:"auto",fontFamily:"sans-serif",textAlign:"center"}}><h1>Supreme Authority</h1><p>Owner / Founder Only</p><input placeholder="Owner Email" style={{display:"block",width:"100%",padding:12,margin:"8px 0"}} onChange={e=>setEmail(e.target.value)}/><input type="password" placeholder="Supreme Code" style={{display:"block",width:"100%",padding:12,margin:"8px 0"}} onChange={e=>setCode(e.target.value)}/><button onClick={login} style={{width:"100%",padding:14,background:"#000",color:"#fff",borderRadius:8}}>Enter Supreme Dashboard</button><p>{msg}</p></main>
}

// FOUNDER 001 - Yubuindu Ediris Bolack Mamerika - Title: OS - Reg: 001 - Phone: 08160861381 - Access: FULL - All Records, Transactions, Class Activities
