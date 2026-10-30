export const dynamic = 'force-dynamic'
export const dynamic = 'force-dynamic'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({ 
    include: { institution: true }, 
    orderBy: { createdAt: 'desc' } 
  })
  return (
    <main className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Courses</h1>
          <p className="text-muted-foreground mt-2">Secure courses - {courses.length} courses in DB</p>
        </div>
        <Link href="/" className="bg-black text-white px-4 py-2 rounded-lg">Home</Link>
      </div>
      <div className="mt-6 grid gap-4">
        {courses.length === 0 ? (
          <div className="rounded-lg border p-12 text-center">
            <p className="text-gray-500">No courses yet - DB is empty!</p>
            <p className="text-sm text-gray-400 mt-2">✅ Prisma v6 + Neon connected - Ready to add courses!</p>
          </div>
        ) : (
          courses.map(c => (
            <div key={c.id} className="rounded-lg border p-4">
              <h3 className="font-bold">{c.title}</h3>
              <p className="text-sm text-gray-500">{c.description || 'No description'} • {c.institution.name}</p>
            </div>
          ))
        )}
      </div>
    </main>
  )
}

export const dynamic = 'force-dynamic'
export const dynamic = 'force-dynamic'

export const dynamic = 'force-dynamic'
export const dynamic = 'force-dynamic'
