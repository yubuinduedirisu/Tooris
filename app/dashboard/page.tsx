"use client"
import { useEffect, useState } from "react"
export default function Dashboard() {
  const [logs, setLogs] = useState<any[]>([])
  useEffect(() => { fetch("/api/progress").then(r=>r.json()).then(setLogs) }, [])
  const save = async () => {
    await fetch("/api/progress", { method: "POST", body: JSON.stringify({ percent: 100, note: "Build completed" }), headers: {"Content-Type":"application/json"} })
    alert("Progress saved!")
    location.reload()
  }
  return (
    <div style={{padding:20}}>
      <h1>Dashboard - 100%</h1>
      <button onClick={save} style={{padding:10, background:"green", color:"white"}}>SAVE 100%</button>
      <ul>{logs.map((l:any,i:number)=><li key={i}>{l.date} - {l.percent}% - {l.note}</li>)}</ul>
    </div>
  )
}
