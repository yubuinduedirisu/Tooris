import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null)
  const token = form?.get('token') as string || (await req.json().catch(()=>({}))).token
  
  if (!token) return NextResponse.json({ error: "No token" }, { status: 400 })

  const invite = await prisma.invites.findUnique({ where: { token } })
  if (!invite || invite.accepted || invite.expiresAt < new Date()) {
    return NextResponse.json({ error: "Invalid/expired" }, { status: 400 })
  }

  // Mark accepted
  await prisma.invites.update({
    where: { token },
    data: { accepted: true }
  })

  // Here you would create user or add to institution
  // await prisma.users.update({ where: { email: invite.email }, data: { institutionId: invite.institutionId, authorityLevel: invite.authorityLevel }})

  return NextResponse.redirect(new URL(`/login?invited=${invite.email}`, req.url))
}
