"use client"
import { useState, useEffect } from "react"
export default function AgentDashboard(){
  const [list,setList]=useState<any[]>([])
  useEffect(()=>{ fetch("/api/gateway/request-access-full").then(r=>r.json()).catch(()=>setList([{fullName:"Demo User", email:"demo@tooris.com", country:"Nigeria", state:"Gombe", county:"Akko", homeAddress:"Dadin Kowa No 12", age:26, phone:"080", registrationNumber:"TOORIS-REG-2024-DEMO", gatewayCode:"TOORIS-8K2P-91XQ"}])) },[])
  const approve=(item:any)=>{
    const reg=`TOORIS-REG-${new Date().getFullYear()}-${Math.random().toString(36).substring(2,6).toUpperCase()}`
    const code=`TOORIS-${Math.random().toString(36).substring(2,6).toUpperCase()}-${Math.random().toString(36).substring(2,6).toUpperCase()}`
    alert(`Approved ${item.email}\nReg No: ${reg}\nGateway Code: ${code}\nLogin link: https://tooris.com/login?reg=${reg}\nBanner Hint: Touch banner 7 Tooris Platform Art\nSend via page/message with banner hint description — Login must match passport, ID, username, reg number`)
  }
  return(
    <main className="min-h-screen bg-white p-6">
      <h1 className="text-2xl font-black">AGENT DASHBOARD — WhatsApp Group — Examination, Verification, Registration</h1>
      <p className="text-xs mt-2">List all Face 1 requests with 4 passport, ID copy, full address till home County State MUST, guidance info, under 20 letters, married women husband approval — WhatsApp Verified checkbox — Assign Student to class, Teacher, Admin to office, Business maker to supermarket name — Generate reg number + login link sent to student</p>
      <div className="mt-6 border-2 border-black rounded-2xl overflow-hidden">
        <table className="w-full text-xs"><thead className="bg-black text-white"><tr><th className="p-3 text-left">Name</th><th className="p-3">Full Address MUST</th><th className="p-3">Reg No</th><th className="p-3">Code</th><th className="p-3">Action</th></tr></thead><tbody>{list.map((i,idx)=>(<tr key={idx} className="border-t"><td className="p-3">{i.fullName}<br/>{i.email}<br/>Age:{i.age}</td><td className="p-3">{i.country}, {i.state}, {i.county}, {i.homeAddress}<br/>Phone:{i.phone}</td><td className="p-3 font-mono">{i.registrationNumber}</td><td className="p-3 font-mono">{i.gatewayCode}</td><td className="p-3"><button onClick={()=>approve(i)} className="bg-black text-white px-4 py-2 rounded-full">Approve → Generate Reg + Login link + Banner hint</button></td></tr>))}</tbody></table>
      </div>
    </main>
  )
}
