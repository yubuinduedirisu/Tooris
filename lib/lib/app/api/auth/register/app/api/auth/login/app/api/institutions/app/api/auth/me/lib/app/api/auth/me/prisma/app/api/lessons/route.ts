import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const lessonSchema = z.object({
  title: z.string().min(3).max(200),
  content: z.string().optional(),
  videoUrl: z.string().url().optional(),
  order: z.number().default(0),
  courseId: z.string().cuid(),
})

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const body = await req.json()
    const parsed = lessonSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    
    const course = await prisma.course.findUnique({ where: { id: parsed.data.courseId } })
    if (!course) return NextResponse.json({ error: 'Course not found' }, { status: 404 })

    const lesson = await prisma.lesson.create({ data: parsed.data })
    await prisma.auditLog.create({ data: { actorId: userId, action: 'CREATE_LESSON', targetId: lesson.id, institutionId: course.institutionId } })
    return NextResponse.json(lesson, { status: 201 })
  } catch (e) { return NextResponse.json({ error: 'Server error' }, { status: 500 }) }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const courseId = searchParams.get('courseId')
    if (!courseId) return NextResponse.json({ error: 'courseId required' }, { status: 400 })
    const lessons = await prisma.lesson.findMany({ where: { courseId }, orderBy: { order: 'asc' } })
    return NextResponse.json(lessons)
  } catch (e) { return NextResponse.json({ error: 'Server error' }, { status: 500 }) }
      }
