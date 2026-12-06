import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export async function GET() {
  const fees = await prisma.fee.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  return NextResponse.json({ success: true, fees });
}
export async function POST(req: NextRequest) {
  const { studentId, amount, note } = await req.json();
  if (!studentId || !amount) return NextResponse.json({ error: "studentId + amount required" }, { status: 400 });
  const fee = await prisma.fee.create({ data: { studentId, amount: Number(amount), note: note || "", status: "PENDING" } });
  return NextResponse.json({ success: true, fee });
}
