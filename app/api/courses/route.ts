import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const { title, description } = await req.json()
    const course = await prisma.course.create({
      data: { title, description, institutionId: (await prisma.institution.findFirst())?.id || '' }
    })
    return NextResponse.json(course)
  } catch (e:any) {
    // fallback if prisma path different
    try {
      const { PrismaClient } = await import('@prisma/client')
      const p = new PrismaClient()
      const inst = await p.institution.findFirst()
      const course = await p.course.create({ data: { title: (await req.json()).title, description: (await req.json()).description, institutionId: inst?.id || '' } })
      return NextResponse.json(course)
    } catch (err) {
      return NextResponse.json({ error: String(e) }, { status: 500 })
    }
  }
}
