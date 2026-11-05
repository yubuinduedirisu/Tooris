"use client";

type Audit = { id:string; severity?:string; createdAt?:string; message?:string; actorEmail?:string; email?:string; action?:string; target?:string; detail?:string; blocked?:boolean; userId?:string; };
type SecItem = { id:string; severity?:string; createdAt?:string; message?:string; actorEmail?:string; email?:string; action?:string; target?:string; detail?:string; type?:string; blocked?:boolean; userId?:string; };
;
import Link from "next/link";import {useEffect,useState} from "react";import {useRouter} from "next/navigation";
export default function Compliance(){const[user,setUser]=useState<{id:string;email:string;role:string}|null>(null);const[audits,setAudits]=useState<SecItem[]>([]);const[sec,setSec]=useState<SecItem[]>([]);const r=useRouter();
useEffect(()=>{fetch("/api/auth/me").then(a=>a.json()).then(j=>{if(!j.ok) r.push("/login"); else {if(j.user.role!=="SUPREME_AUTHORITY"&&j.user.role!=="SECURITY_AGENT"){alert("Need SUPREME or SECURITY"); r.push("/my-courses"); return} setUser(j.user); fetch("/api/audit").then(a=>a.json()).then(d=>{setAudits(d.audits||[]); setSec(d.security||[])})}})},[r]);
const critical=sec.filter((s:SecItem)=>s.severity==="CRITICAL"||s.severity==="HIGH").length;
return<div style={{padding:20,fontFamily:"monospace"}}><h1>COMPLIANCE & SECURITY INTELLIGENCE - Future 4</h1><p>User: {user?.email} | Role: {user?.role}</p>
<h2>Compliance Framework</h2><p>✅ Audit logs: Every login, gateway verify, role change logged</p><p>✅ Data retention: Logs kept 100 latest, privacy masked</p><p>✅ Child protection compliance: ConsentLog + guardian check</p><p>✅ Threat detection: {sec.length} events tracked</p>
<h2>Security Intelligence - Threats ({critical} critical/high)</h2>{sec.map((s:SecItem)=><div key={s.id} style={{border:s.severity==="CRITICAL"?"2px solid red":s.severity==="HIGH"?"2px solid orange":"1px solid #ccc",margin:4,padding:6,background:s.blocked?"#ffe0e0":"white"}}>{new Date(s.createdAt ?? '').toLocaleString()} | {s.type} | {s.severity} | {s.email||"unknown"} | {s.detail} {s.blocked&&" [BLOCKED]"}</div>)}
<h2>Audit Log - Accountability (Last 100)</h2>{audits.map((a:Audit)=><div key={a.id} style={{border:"1px solid #999",margin:3,padding:4,fontSize:12}}>{new Date(a.createdAt ?? '').toLocaleString()} | {a.actorEmail||"system"} | {a.action} | {a.target} | {a.detail}</div>)}
<h2>Incident Response</h2><p>Failed login &gt;=5 in 15 min → Auto block | Reused gateway code → Block + log | All blocked events show red</p><p><Link href="/guardian">Guardian</Link> | <Link href="/my-courses">My Courses</Link></p></div>}
