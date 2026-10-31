import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { hashPassword, signToken } from "@/lib/auth"

export async function POST(req: Request){
  try{
    const { email, password, fullName } = await req.json()
    if(!email || !password) return NextResponse.json({error:"Email and password required"},{status:400})
    const existing = await prisma.user.findUnique({ where: { email } })
    if(existing) return NextResponse.json({error:"User exists"},{status:400})
    const hashed = await hashPassword(password)
    const user = await prisma.user.create({ data: { email, password: hashed, fullName: fullName || email } })
    const token = await signToken({ userId: user.id, email: user.email })
    return NextResponse.json({ token, user })
  }catch(e:any){
    return NextResponse.json({error:e.message},{status:500})
  }
}
