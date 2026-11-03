import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, AuthorityLevel } from '@prisma/client'
import { randomBytes } from 'crypto'

const prisma = new PrismaClient()

// POST /api/invites - Invite user (FOUNDER / SUPREME_AUTHORITY only)
export async function POST(req: NextRequest) {
  try {
    const { email, authorityLevel, institutionId, invitedById } = await req.json()

    if (!email || !authorityLevel || !institutionId || !invitedById) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    }

    // Check inviter is FOUNDER or SUPREME_AUTHORITY
    const inviter = await prisma.users.findUnique({ where: { id: invitedById } })
    if (!inviter || !['FOUNDER','SUPREME_AUTHORITY'].includes(inviter.authorityLevel)) {
      return NextResponse.json({ error: "Not authorized" }, { status: 403 })
    }

    const token = randomBytes(32).toString('hex')
    const expiresAt = new Date(Date.now() + 7*24*60*60*1000) // 7 days

    const invite = await prisma.invites.create({
      data: {
        email,
        authorityLevel: authorityLevel as AuthorityLevel,
        token,
        institutionId,
        invitedById,
        expiresAt
      }
    })

    // TODO: Send email with link: /invite?token=${token}
    const inviteLink = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/invite?token=${token}`

    return NextResponse.json({ invite, inviteLink })
  } catch (e:any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

// GET /api/invites?token=xxx - Verify token
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token')
  if (!token) return NextResponse.json({ error: "No token" }, { status: 400 })

  const invite = await prisma.invites.findUnique({
    where: { token },
    include: { institution: true }
  })

  if (!invite) return NextResponse.json({ error: "Invalid token" }, { status: 404 })
  if (invite.accepted) return NextResponse.json({ error: "Already used" }, { status: 410 })
  if (invite.expiresAt < new Date()) return NextResponse.json({ error: "Expired" }, { status: 410 })

  return NextResponse.json({ invite })
}
