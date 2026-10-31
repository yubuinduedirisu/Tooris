"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
export default function GatewayPage() {
  const [code, setCode] = useState("")
  const [status, setStatus] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const verifyCode = async () => {
    setLoading(true)
    setStatus("Verifying...")
    try {
      const res = await fetch("/api/gateway/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: code.trim() }) })
      const data = await res.json()
      if (data.valid) {
        sessionStorage.setItem("gateway_verified", "true")
        setStatus("✓ Valid — Redirecting to Home Page 2...")
        setTimeout(() => router.push("/home"), 1000)
      } else { setStatus(`✗ ${data.error} — No bypass`) }
    } catch { setStatus("Server error") }
    setLoading(false)
  }
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white text-black rounded-2xl p-8">
        <h1 className="text-xl font-bold">Concealed Gateway</h1>
        <p className="text-xs text-gray-500 mt-2">SUPER AUTHORITY — Single-use — 10-20 min — Law 4</p>
        <div className="mt-6">
          <label className="text-sm font-semibold">Gateway Code</label>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="TOORIS-8K2P-91XQ" className="mt-2 w-full border border-black rounded-full px-4 py-3 text-sm tracking-widest" />
        </div>
        <button onClick={verifyCode} disabled={loading || !code} className="mt-6 w-full bg-black text-white py-3 rounded-full text-sm disabled:opacity-50">{loading ? "Verifying..." : "Verify & Enter Home"}</button>
        {status && <div className="mt-4 text-xs border p-3 rounded-xl bg-gray-50">{status}</div>}
        <div className="mt-6 text-[10px] text-gray-500 border-t pt-4"><p><b>NO BYPASS:</b> Direct /home blocked without code</p></div>
        <div className="mt-4 text-center"><a href="/" className="text-xs underline">← Back to Security Board Page 1</a></div>
      </div>
    </main>
  )
}
