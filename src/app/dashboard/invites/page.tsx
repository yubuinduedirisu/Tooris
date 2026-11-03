'use client'
import { useState } from 'react'

export default function InvitesPage() {
  const [email, setEmail] = useState('')
  const [level, setLevel] = useState('MEMBER')
  const [link, setLink] = useState('')
  const [loading, setLoading] = useState(false)

  async function invite() {
    setLoading(true)
    const res = await fetch('/api/invites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        authorityLevel: level,
        institutionId: '9aee4fa5-f119-424c-b93b-bd0ce43b44f0', // your institution
        invitedById: 'bd00a893-fbea-4052-80ab-f0561751ac08' // your user
      })
    })
    const data = await res.json()
    if (data.inviteLink) setLink(data.inviteLink)
    else alert(data.error)
    setLoading(false)
  }

  return (
    <div style={{ padding: 40, maxWidth: 500 }}>
      <h1>Invite Member</h1>
      <input style={{ width: '100%', padding: 10, marginTop: 10 }} placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <select style={{ width: '100%', padding: 10, marginTop: 10 }} value={level} onChange={e=>setLevel(e.target.value)}>
        <option>MEMBER</option>
        <option>INSTITUTION_ADMIN</option>
        <option>SECURITY_AGENT</option>
        <option>SUPREME_AUTHORITY</option>
      </select>
      <button onClick={invite} disabled={loading} style={{ width: '100%', padding: 12, marginTop: 15, background: 'black', color: 'white' }}>
        {loading ? 'Sending...' : 'Create Invite Link'}
      </button>
      {link && (
        <div style={{ marginTop: 20, padding: 15, background: '#f0f0f0', wordBreak: 'break-all' }}>
          <b>Link:</b> {link}
          <br/><button onClick={()=>navigator.clipboard.writeText(link)}>Copy</button>
        </div>
      )}
    </div>
  )
}
