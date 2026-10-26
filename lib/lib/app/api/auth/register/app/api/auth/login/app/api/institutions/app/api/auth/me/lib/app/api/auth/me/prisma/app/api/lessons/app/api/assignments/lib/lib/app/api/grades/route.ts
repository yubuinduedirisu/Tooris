import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const gradeSchema = z.object({
  submissionId: z.string().cuid(),
  score: z.number().min(0),
  feedback: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const body = await req.json()
    const parsed = gradeSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

    const submission = await prisma.submission.findUnique({
      where: { id: parsed.data.submissionId },
      include: { assignment: { include: { course: true } } }
    })
    if (!submission) return NextResponse.json({ error: 'Submission not found' }, { status: 404 })

    // Only teacher/admin can grade
    const membership = await prisma.membership.findFirst({
      where: { userId, institutionId: submission.assignment.course.institutionId, role: { in: ['TEACHER', 'INSTITUTION_ADMIN', 'SUPER_ADMIN'] }, status: 'ACTIVE' }
    })
    if (!membership) return NextResponse.json({ error: 'Only teacher can grade' }, { status: 403 })

    if (parsed.data.score > submission.assignment.maxScore) {
      return NextResponse.json({ error: `Score cannot exceed max ${submission.assignment.maxScore}` }, { status: 400 })
    }

    const updated = await prisma.submission.update({
      where: { id: parsed.data.submissionId },
      data: { score: parsed.data.score, feedback: parsed.data.feedback, gradedById: userId, gradedAt: new Date() }
    })

    return NextResponse.json({ message: 'Graded', submission: updated })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const { searchParams } = new URL(req.url)
    const assignmentId = searchParams.get('assignmentId')
    const studentId = searchParams.get('studentId') || userId

    if (assignmentId) {
      const subs = await prisma.submission.findMany({ where: { assignmentId, studentId }, include: { assignment: true } })
      return NextResponse.json(subs)
    }

    const subs = await prisma.submission.findMany({ where: { studentId }, include: { assignment: { include: { course: true } } }, orderBy: { submittedAt: 'desc' } })
    return NextResponse.json(subs)
  } catch (e) { return NextResponse.json({ error: 'Server error' }, { status: 500 }) }
      }
