import { callAI } from "@/lib/ai";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { courseId, subject } = await req.json();
  const path = await (prisma as any).learningPath.upsert({ where: { userId_courseId: { userId: user.id, courseId } }, update: { progress: { increment: 0.1 } }, create: { userId: user.id, courseId, progress: 0.1 } });
  const r = await callAI("Generate 5 practice questions for " + String(subject || "General") + " with answers and explanations. Keep it clear for a student.");
    return NextResponse.json({ success: true, practice: r, path });
}
export async function GET() { return NextResponse.json({ future: "F1 Practice" }); }
