import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()
    console.log("LOGIN ATTEMPT:", email)

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() }
    })

    console.log("FOUND USER:", !!user)

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const hash = (user as any).password || (user as any).passwordHash || ""
    const ok = await bcrypt.compare(password, hash)

    if (!ok) {
      return NextResponse.json({ error: "Wrong pass" }, { status: 401 })
    }

    return NextResponse.json({ success: true, user: { id: user.id, email: user.email, fullName: user.fullName } })
  } catch (e: any) {
    console.error("LOGIN ERROR:", e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
