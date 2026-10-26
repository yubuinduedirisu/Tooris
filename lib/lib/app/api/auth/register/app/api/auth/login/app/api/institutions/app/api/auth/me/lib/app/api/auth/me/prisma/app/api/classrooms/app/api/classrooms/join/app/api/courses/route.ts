import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const courseSchema = z.object({
  title: z.string().min(3).max(200),
  code: z.string().min(2).max(20),
  description: z.string().optional(),
  level: z.string().min(2),
  institutionId: z.string().cuid(),
  classroomId: z.string().cuid().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const body = await req.json()
    const parsed = courseSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    const { institutionId, ...data } = parsed.data
    const membership = await prisma.membership.findFirst({ where: { userId, institutionId, role: { in: ['INSTITUTION_ADMIN', 'TEACHER', 'SUPER_ADMIN'] }, status: 'ACTIVE' } })
    if (!membership) return NextResponse.json({ error: 'Only teacher/admin' }, { status: 403 })
    const course = await prisma.course.create({ data: { ...data, institutionId } })
    return NextResponse.json(course, { status: 201 })
  } catch (e) { return NextResponse.json({ error: 'Server error' }, { status: 500 }) }
}

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const { searchParams } = new URL(req.url)
    const institutionId = searchParams.get('institutionId')
    if (!institutionId) return NextResponse.json({ error: 'institutionId required' }, { status: 400 })
    const courses = await prisma.course.findMany({ where: { institutionId }, orderBy: { createdAt: 'desc' } })
    return NextResponse.json(courses)
  } catch (e) { return NextResponse.json({ error: 'Server error' }, { status: 500 }) }
  }
