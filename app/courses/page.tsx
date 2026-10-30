import Link from 'next/link'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
export const dynamic = 'force-dynamic'

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({ orderBy: { createdAt: 'desc' } })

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
            <p>{c.description || c.code}</p>
            <small>{new Date(c.createdAt).toLocaleDateString()}</small>
          </div>
        ))}
        {courses.length === 0 && <p>No courses yet. Click + Add Course</p>}
      </div>
    </div>
  )
}
