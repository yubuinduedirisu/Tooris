import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { comparePassword } from "@/lib/auth"
import { signToken } from "@/lib/jwt"

export async function POST(req: Request){
  try{
    const { email, password } = await req.json()
    if(!email || !password) return NextResponse.json({error:"Email and password required"},{status:400})
    const user = await prisma.user.findUnique({ where: { email } })
    if(!user || !user.password) return NextResponse.json({error:"Invalid credentials"},{status:401})
    const valid = await comparePassword(password, user.password)
    if(!valid) return NextResponse.json({error:"Invalid credentials"},{status:401})
    const token = await signToken({ userId: user.id, email: user.email })
    return NextResponse.json({ token, user })
  }catch(e:any){
    return NextResponse.json({error:e.message},{status:500})
  }
}
