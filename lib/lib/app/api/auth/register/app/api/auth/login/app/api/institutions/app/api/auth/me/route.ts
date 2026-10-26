import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, createdAt: true }
    })

    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    const memberships = await prisma.membership.findMany({
      where: { userId, status: 'ACTIVE' },
      include: { institution: { select: { id: true, name: true, slug: true } } }
    })

    return NextResponse.json({ user, memberships })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
                             }
