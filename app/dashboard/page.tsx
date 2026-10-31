import { prisma } from "@/lib/prisma"

export default async function DashboardPage(){
  const [userCount, courseCount] = await Promise.all([
    prisma.user.count(),
    prisma.course.count(),
  ])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="border p-4 rounded">
          <p className="text-sm text-gray-500">Total Users</p>
          <p className="text-2xl font-bold">{userCount}</p>
        </div>
        <div className="border p-4 rounded">
          <p className="text-sm text-gray-500">Total Courses</p>
          <p className="text-2xl font-bold">{courseCount}</p>
        </div>
      </div>
    </div>
  )
}
