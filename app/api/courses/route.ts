import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
export async function GET(){
  const courses = await prisma.course.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(courses)
}
export async function POST(req: Request){
  try{
    const body = await req.json()
    console.log("BODY:", body)
    const title = body.title?.trim()
    const code = (body.code || body.courseCode)?.trim().toUpperCase()
    if(!title || !code) return NextResponse.json({error:`Missing - title:${title} code:${code}`},{status:400})
    const exists = await prisma.course.findUnique({ where: { code } })
    if(exists) return NextResponse.json({error:`Code ${code} exists already`},{status:400})
    const course = await prisma.course.create({ data: { title, code, description: title } })
    return NextResponse.json(course)
  }catch(e:any){
    console.error(e)
    return NextResponse.json({error:e.message},{status:500})
  }
}
