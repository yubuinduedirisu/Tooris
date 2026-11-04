import Link from 'next/link'
export default function NotFound() {
  return (
    <main style={{ padding: 32, textAlign: 'center', fontFamily: 'system-ui' }}>
      <h1>404 - Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <div style={{ marginTop: 16 }}>
        <Link href="/">Go home</Link>
      </div>
    </main>
  )
}
