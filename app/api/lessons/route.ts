import { prisma } from "../../../lib/prisma"
import { NextResponse } from "next/server"
export async function GET() {
  const lessons = await prisma.lesson.findMany()
  return NextResponse.json(lessons)
}
export async function POST(req: Request) {
  const { title, content, courseId } = await req.json()
  const lesson = await prisma.lesson.create({ 
    data: { 
      title: title || "New Lesson", 
      content: content || "Lesson content here", 
      courseId: courseId || null 
    } 
  })
  return NextResponse.json(lesson)
}
