export const dynamic = 'force-dynamic'
export const dynamic = 'force-dynamic'
import { prisma } from '@/lib/prisma'

export default async function DashboardPage() {
  const [userCount, instCount, courseCount] = await Promise.all([
    prisma.user.count(),
    prisma.institution.count(),
    prisma.course.count(),
  ])
  return (
    <main className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="text-muted-foreground mt-2">Institution Admin Dashboard - Stage 2 Live</p>
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="border rounded-lg p-6"><p className="text-sm text-gray-500">Users</p><p className="text-2xl font-bold">{userCount}</p></div>
        <div className="border rounded-lg p-6"><p className="text-sm text-gray-500">Institutions</p><p className="text-2xl font-bold">{instCount}</p></div>
        <div className="border rounded-lg p-6"><p className="text-sm text-gray-500">Courses</p><p className="text-2xl font-bold">{courseCount}</p></div>
      </div>
      <div className="mt-6 border rounded-lg p-8 text-center bg-green-50">
        ✅ Stage 2 Complete - Prisma v6.7.0 + Neon DB Synced + Alpine Fixed!
      </div>
    </main>
  )
}

export const dynamic = 'force-dynamic'
export const dynamic = 'force-dynamic'
export const dynamic = 'force-dynamic'

export const dynamic = 'force-dynamic'
export const dynamic = 'force-dynamic'
export const dynamic = 'force-dynamic'
