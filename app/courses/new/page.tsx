export const dynamic = 'force-dynamic'
export const dynamic = 'force-dynamic'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

async function createCourse(formData: FormData) {
  'use server'
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const institutionId = formData.get('institutionId') as string
  if (!title || !institutionId) throw new Error('Required')
  await prisma.course.create({ data: { title, description, institutionId } })
  redirect('/courses')
}

export default async function NewCoursePage() {
  const institutions = await prisma.institution.findMany()
  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold">Create New Course</h1>
      <form action={createCourse} className="mt-6 space-y-4 border p-6 rounded-lg">
        <div>
          <label className="text-sm font-medium">Title *</label>
          <input name="title" required placeholder="Maths 101" className="w-full mt-1 border rounded p-3 text-base" />
        </div>
        <div>
          <label className="text-sm font-medium">Description</label>
          <textarea name="description" className="w-full mt-1 border rounded p-3 text-base" rows={3}></textarea>
        </div>
        <div>
          <label className="text-sm font-medium">Institution *</label>
          <select name="institutionId" required className="w-full mt-1 border rounded p-3 text-base">
            {institutions.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
          </select>
        </div>
        <button type="submit" className="w-full bg-black text-white p-4 rounded-lg font-bold">Create Course</button>
      </form>
    </main>
  )
}
export const dynamic = 'force-dynamic'
export const dynamic = 'force-dynamic'
