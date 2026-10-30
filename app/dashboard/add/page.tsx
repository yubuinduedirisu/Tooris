'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AddCoursePage() {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: any) {
    e.preventDefault()
    setLoading(true)
    const res = await fetch('/api/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description: desc })
    })
    setLoading(false)
    if (res.ok) {
      router.push('/courses')
    } else {
      alert('Failed to save. Check console')
    }
  }

  return (
    <div style={{padding: 40, maxWidth: 500}}>
      <h1>Add Course</h1>
      <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 20}}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title e.g. English" style={{padding: 12, borderRadius: 8, border: '1px solid #ccc'}} required />
        <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Code e.g. 103" style={{padding: 12, borderRadius: 8, border: '1px solid #ccc', height: 100}} required />
        <button type="submit" disabled={loading} style={{padding: 12, background: 'black', color: 'white', borderRadius: 8}}>
          {loading ? 'Saving...' : 'Create Course →'}
        </button>
      </form>
    </div>
  )
}
