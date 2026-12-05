import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
  const { id, decision, note } = await req.json();
  if (!id || !decision) return NextResponse.json({ ok: false, error: "id + decision required" }, { status: 400 });
  const rec = await prisma.carvamReview.create({ data: { carvamId: id, decision, note: note || "", agentB: decision === "CORRECT", status: decision === "CORRECT" ? "UNDER_REVIEW" : "CORRECTION_NEEDED" } });
  return NextResponse.json({ ok: true, id: rec.id, status: rec.status, next: decision === "CORRECT" ? "AGENT_B_REVIEW" : "AGENT_A_CORRECTION" });
}
export async function GET() {
  const reviews = await prisma.carvamReview.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  return NextResponse.json({ success: true, reviews });
}
