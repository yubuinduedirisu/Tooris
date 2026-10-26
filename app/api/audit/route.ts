import { prisma } from "../../../lib/prisma"
import { NextResponse } from "next/server"
export async function GET() {
  const logs = await prisma.auditLog.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(logs)
}
export async function POST(req: Request) {
  const { action } = await req.json()
  const log = await prisma.auditLog.create({ data: { action } })
  return NextResponse.json(log)
}
