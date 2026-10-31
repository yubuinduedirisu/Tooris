"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
export default function Face3Home(){
  const [portal,setPortal]=useState("student")
  const [user,setUser]=useState<any>(null)
  const router=useRouter()
  useEffect(()=>{
    const f2=sessionStorage.getItem("face2_verified")||localStorage.getItem("face2_verified")
    const f1=sessionStorage.getItem("face1_verified")||localStorage.getItem("face1_verified")
    if(f1!=="true") { router.push("/login"); return }
    if(f2!=="true") { router.push("/magic"); return }
    setUser({email: sessionStorage.getItem("user_email"), reg: sessionStorage.getItem("reg_no")||localStorage.getItem("reg_no")})
  },[router])
  return(
    <main className="min-h-screen bg-[#f7f5ef] p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-black">TOORIS — FACE 3 — HOME — All Boards</h1>
        <p className="text-xs mt-2">Personal account, Staff room particular by institution, Private room, General announcement for all institutions, Business supermarket for traders with valid registration, Publishing advertising, Social transactions Facebook WhatsApp Telegram — Contains all info you mentioned</p>
        <div className="mt-6 bg-black text-white p-4 rounded-xl">
          <p className="text-sm font-bold">Choose your portal — Top line — Switching from room to room:</p>
          <select value={portal} onChange={e=>setPortal(e.target.value)} className="mt-3 w-full bg-white text-black rounded-full px-4 py-3 text-sm font-bold">
            <option value="student">Student — CURRICULUM Class Room — Courses, class, room number, academical curriculum inside after login</option>
            <option value="teacher">Teacher — Lessons — Lessons Office</option>
            <option value="business">Business Maker — Store business center name — Supermarket — Particular traders</option>
            <option value="parent">Parent / Guidance — Assessment — Assessment Office</option>
            <option value="staff">Staff — Office — Office assignment — Administration</option>
            <option value="admin">Admin — Hierarchy — Duty document — Position level classe course on proposal</option>
          </select>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border-2 border-black rounded-2xl p-6"><h3 className="font-bold">User: {user?.email}</h3><p className="text-xs mt-2">Reg No: {user?.reg}</p><p className="text-[10px] mt-2 text-gray-500">Login info must match info in Tooris like passport photo, ID number, username, registration number — Like you said</p></div>
          <div className="bg-white border-2 border-black rounded-2xl p-6"><h3 className="font-bold">Current Portal: {portal.toUpperCase()}</h3>{portal==="student" && <p className="text-xs mt-2">CURRICULUM Class Room — Courses — Class — Room number — Academical curriculum — Only future on his level — Isolation — No user will see unless future on his level</p>}{portal==="teacher" && <p className="text-xs mt-2">Lessons — Teacher dashboard — Class management</p>}{portal==="business" && <p className="text-xs mt-2">Store business center name — Supermarket — Business — Valid registration — Assignment via WhatsApp group form via link/soft copy → Info gardened used for hierarchy</p>}{portal==="parent" && <p className="text-xs mt-2">Assessment — Parent monitoring</p>}{portal==="staff" && <p className="text-xs mt-2">Office — Administration — Staff room particular by institution — Private room — General announcement for all institutions</p>}</div>
          <div className="bg-white border-2 border-black rounded-2xl p-6"><h3 className="font-bold">Assignment</h3><p className="text-xs mt-2">WhatsApp group form via link/soft copy → Info gardened used for hierarchy → Student position level classe course on proposal duty document → Business maker and administration assignment → Code generating agent generates registration number with login link sent to student</p></div>
        </div>
        <div className="mt-6 bg-yellow-100 border rounded-xl p-4 text-xs">County State MUST Home address verified — Full address Country till home saved — Personal account — Staff room — Private room — General announcement — Business supermarket — Publishing advertising — Social transactions</div>
      </div>
    </main>
  )
}
