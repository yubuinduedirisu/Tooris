import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

export default function AddCoursePage() {
  async function addCourse(formData: FormData) {
    'use server'
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    
    await prisma.course.create({
      data: { title, description, price: 0, published: true }
    })
    redirect('/courses')
  }

  return (
    <div style={{padding: 40, maxWidth: 500}}>
      <h1>Add Course</h1>
      <form action={addCourse} style={{display: 'flex', flexDirection: 'column', gap: 12}}>
        <input name="title" placeholder="Course Title - e.g. Web Dev" required style={{padding: 12, border: '1px solid #ccc', borderRadius: 8}} />
        <textarea name="description" placeholder="Description" required style={{padding: 12, border: '1px solid #ccc', borderRadius: 8, height: 100}} />
        <button style={{padding: 12, background: 'black', color: 'white', borderRadius: 8}}>Create Course →</button>
      </form>
    </div>
  )
}
