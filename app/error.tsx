'use client';
import Link from "next/link"
export default function Error({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
  return (
    <main style={{ padding: 32, textAlign: 'center', fontFamily: 'system-ui' }}>
      <h1>Something went wrong</h1>
      <p>Please try again. If the problem continues, contact support.</p>
      {error?.digest && <p style={{ fontSize: 12, opacity: 0.6 }}>Ref: {error.digest}</p>}
      <button onClick={() => reset()} style={{ padding: '10px 20px', marginTop: 16, cursor: 'pointer' }}>
        Try again
      </button>
      <div style={{ marginTop: 16 }}>
        <Link href="/">Go home</Link>
      </div>
    </main>
  )
}
