import { prisma } from "../../../lib/prisma"
import { NextResponse } from "next/server"
export async function POST(req: Request) {
  const { percent, note } = await req.json()
  const p = await prisma.progress.create({
    data: { percent, note: `${note} - ${new Date().toLocaleString("en-GB")}`, date: new Date() }
  })
  return NextResponse.json(p)
}
export async function GET() {
  const all = await prisma.progress.findMany({ orderBy: { date: "desc" } })
  return NextResponse.json(all)
}
