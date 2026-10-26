import { prisma } from "../../../lib/prisma"
import { NextResponse } from "next/server"
export async function GET() {
  const messages = await prisma.message.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(messages)
}
export async function POST(req: Request) {
  const { content } = await req.json()
  const msg = await prisma.message.create({ data: { content: content || "Hello" } })
  return NextResponse.json(msg)
}
