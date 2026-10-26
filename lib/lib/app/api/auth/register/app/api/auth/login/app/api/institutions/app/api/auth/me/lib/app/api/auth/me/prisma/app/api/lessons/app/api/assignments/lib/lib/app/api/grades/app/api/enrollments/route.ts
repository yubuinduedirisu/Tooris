import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const institutionId = searchParams.get('institutionId')
    const classroomId = searchParams.get('classroomId')

    if (!institutionId) return NextResponse.json({ error: 'institutionId required' }, { status: 400 })

    const membership = await prisma.membership.findFirst({
      where: { userId, institutionId, status: 'ACTIVE' }
    })
    if (!membership) return NextResponse.json({ error: 'Not a member' }, { status: 403 })

    // If classroomId provided, list students in that classroom
    if (classroomId) {
      const enrollments = await prisma.enrollment.findMany({
        where: { classroomId, status: 'ACTIVE' },
        include: { student: { select: { id: true, name: true, email: true, image: true } } },
        orderBy: { joinedAt: 'asc' }
      })
      return NextResponse.json(enrollments)
    }

    // Otherwise list all enrollments in institution
    const classrooms = await prisma.classroom.findMany({
      where: { institutionId },
      include: { _count: { select: { enrollments: true } }, enrollments: { include: { student: { select: { id: true, name: true } } } } }
    })

    return NextResponse.json(classrooms)
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const { searchParams } = new URL(req.url)
    const enrollmentId = searchParams.get('id')

    if (!enrollmentId) return NextResponse.json({ error: 'enrollment id required' }, { status: 400 })

    const enrollment = await prisma.enrollment.findUnique({ where: { id: enrollmentId }, include: { classroom: true } })
    if (!enrollment) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const membership = await prisma.membership.findFirst({
      where: { userId, institutionId: enrollment.classroom.institutionId, role: { in: ['INSTITUTION_ADMIN', 'SUPER_ADMIN'] }, status: 'ACTIVE' }
    })
    if (!membership) return NextResponse.json({ error: 'Only admin can remove' }, { status: 403 })

    await prisma.enrollment.update({ where: { id: enrollmentId }, data: { status: 'INACTIVE' } })
    return NextResponse.json({ message: 'Removed from classroom' })
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
