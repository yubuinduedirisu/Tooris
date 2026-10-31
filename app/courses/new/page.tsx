'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
export default function NewCoursePage(){
  const [title, setTitle] = useState('')
  const [code, setCode] = useState('')
  const router = useRouter()
  async function handleSubmit(e:any){
    e.preventDefault()
    const payload = { title: title.trim(), code: code.trim(), description: title.trim() }
    console.log("SENDING:", payload)
    try{
      const res = await fetch('/api/courses', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await res.json()
      console.log("RECEIVED:", data)
      if(!res.ok) throw new Error(data.error)
      alert("SUCCESS: " + data.title + " - " + data.code)
      router.push('/courses')
    }catch(err:any){
      alert("REAL ERROR: " + err.message)
      console.error(err)
    }
  }
  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Add Course</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full border p-3 rounded" placeholder="Title e.g. History" value={title} onChange={e=>setTitle(e.target.value)} required />
        <input className="w-full border p-3 rounded" placeholder="Code e.g. 104" value={code} onChange={e=>setCode(e.target.value)} required />
        <button type="submit" className="w-full bg-black text-white p-3 rounded">Create Course</button>
      </form>
    </div>
  )
}
