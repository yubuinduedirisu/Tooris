import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { institutionSchema } from '@/lib/validation'

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const parsed = institutionSchema.safeParse(body)
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

    const { name, slug, type } = parsed.data

    const existing = await prisma.institution.findUnique({ where: { slug } })
    if (existing) return NextResponse.json({ error: 'Slug exists' }, { status: 409 })

    const inst = await prisma.institution.create({ data: { name, slug, type } })

    // Make creator INSTITUTION_ADMIN
    await prisma.membership.create({
      data: { userId, institutionId: inst.id, role: 'INSTITUTION_ADMIN' }
    })

    await prisma.auditLog.create({
      data: { actorId: userId, action: 'CREATE_INSTITUTION', targetId: inst.id, institutionId: inst.id }
    })

    return NextResponse.json(inst, { status: 201 })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id')
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const memberships = await prisma.membership.findMany({
      where: { userId, status: 'ACTIVE' },
      include: { institution: true }
    })

    return NextResponse.json(memberships.map(m => m.institution))
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
