import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const joinSchema = z.object({ inviteCode: z.string().min(4) })

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const body = await req.json()
    const parsed = joinSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: 'Invalid code' }, { status: 400 })
    const classroom = await prisma.classroom.findUnique({ where: { inviteCode: parsed.data.inviteCode } })
    if (!classroom) return NextResponse.json({ error: 'Classroom not found' }, { status: 404 })
    let membership = await prisma.membership.findFirst({ where: { userId, institutionId: classroom.institutionId } })
    if (!membership) {
      membership = await prisma.membership.create({ data: { userId, institutionId: classroom.institutionId, role: 'STUDENT', status: 'ACTIVE' } })
    }
    const count = await prisma.enrollment.count({ where: { classroomId: classroom.id, status: 'ACTIVE' } })
    if (count >= classroom.capacity) return NextResponse.json({ error: `Class ${classroom.name} is full` }, { status: 400 })
    const existing = await prisma.enrollment.findUnique({ where: { studentId_classroomId: { studentId: userId, classroomId: classroom.id } } })
    if (existing) return NextResponse.json({ error: 'Already joined' }, { status: 409 })
    const enrollment = await prisma.enrollment.create({ data: { studentId: userId, classroomId: classroom.id, status: 'ACTIVE' }, include: { classroom: true } })
    return NextResponse.json({ message: `Joined ${classroom.name}`, enrollment }, { status: 201 })
  } catch (e) { return NextResponse.json({ error: 'Server error' }, { status: 500 }) }
}

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const enrollments = await prisma.enrollment.findMany({ where: { studentId: userId, status: 'ACTIVE' }, include: { classroom: true } })
    return NextResponse.json(enrollments.map(e => e.classroom))
  } catch (e) { return NextResponse.json({ error: 'Server error' }, { status: 500 }) }
}
