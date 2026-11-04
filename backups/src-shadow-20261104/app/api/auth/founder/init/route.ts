import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword } from '@/lib/auth/password'

export async function POST(req: NextRequest) {
  try {
    const { institutionName, slug, founderEmail, founderPassword } = await req.json()
    if (!institutionName || !slug || !founderEmail || !founderPassword) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    const existingInst = await prisma.institution.findUnique({ where: { slug } })
    if (existingInst) {
      return NextResponse.json({ error: 'Slug exists', institutionId: existingInst.id }, { status: 409 })
    }

    const institution = await prisma.institution.create({
      data: { name: institutionName, slug }
    })

    const user = await prisma.user.create({
      data: {
        email: founderEmail.toLowerCase(),
        passwordHash: await hashPassword(founderPassword),
        institutionId: institution.id,
        authorityLevel: 'FOUNDER'
      }
    })

    return NextResponse.json({ institutionId: institution.id, userId: user.id, message: 'Founder initialized' })
  } catch (e: any) {
    console.error('FOUNDER_INIT_ERROR:', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
