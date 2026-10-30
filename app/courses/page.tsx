import { prisma } from '@/lib/prisma'
import Link from 'next/link'
export const dynamic = 'force-dynamic'

export default async function CoursesPage() {
  const courses = await prisma.course.findMany()
  return (
    <div style={{padding: 40}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h1>Courses ({courses.length})</h1>
        <Link href="/dashboard/add" style={{padding: '12px 20px', background: 'black', color: 'white', borderRadius: 8, textDecoration: 'none'}}>
          + Add Course
        </Link>
      </div>
      <div style={{marginTop: 20, display: 'grid', gap: 16}}>
        {courses.map((c:any) => (
          <div key={c.id} style={{border: '1px solid #ddd', padding: 16, borderRadius: 8}}>
            <h3>{c.title}</h3>
            <p>{c.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
