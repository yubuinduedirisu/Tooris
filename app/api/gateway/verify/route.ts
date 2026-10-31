import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(req: Request){
  try{
    const { code } = await req.json()
    if(!code) return NextResponse.json({ valid: false, error: "Code required" }, { status: 400 })

    const gc = await prisma.gatewayCode.findUnique({ where: { code: code.trim() } })
    if(!gc) return NextResponse.json({ valid: false, error: "Invalid code" })

    if(gc.used) return NextResponse.json({ valid: false, error: "Already used - Single-use" })

    return NextResponse.json({ valid: true, message: "Valid code" })
  }catch(e:any){
    return NextResponse.json({ valid: false, error: e.message }, { status: 500 })
  }
}
