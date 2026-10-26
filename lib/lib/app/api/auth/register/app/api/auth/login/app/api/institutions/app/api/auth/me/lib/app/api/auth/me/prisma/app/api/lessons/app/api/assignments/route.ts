import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const assignmentSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  maxScore: z.number().min(1).max(1000).default(100),
  courseId: z.string().cuid(),
})

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const body = await req.json()
    const parsed = assignmentSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

    const course = await prisma.course.findUnique({ where: { id: parsed.data.courseId } })
    if (!course) return NextResponse.json({ error: 'Course not found' }, { status: 404 })

    const assignment = await prisma.assignment.create({
      data: {
        title: parsed.data.title,
        description: parsed.data.description,
        maxScore: parsed.data.maxScore,
        dueDate: parsed.data.dueDate ? new Date(parsed.data.dueDate) : undefined,
        courseId: parsed.data.courseId
      }
    })
    return NextResponse.json(assignment, { status: 201 })
  } catch (e) { return NextResponse.json({ error: 'Server error' }, { status: 500 }) }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const courseId = searchParams.get('courseId')
    if (!courseId) return NextResponse.json({ error: 'courseId required' }, { status: 400 })
    const assignments = await prisma.assignment.findMany({ where: { courseId }, include: { _count: { select: { submissions: true } } }, orderBy: { createdAt: 'desc' } })
    return NextResponse.json(assignments)
  } catch (e) { return NextResponse.json({ error: 'Server error' }, { status: 500 }) }
}
