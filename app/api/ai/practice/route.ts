import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { courseId, subject } = await req.json();
  const path = await (prisma as any).learningPath.upsert({ where: { userId_courseId: { userId: user.id, courseId } }, update: { progress: { increment: 0.1 } }, create: { userId: user.id, courseId, progress: 0.1 } });
  return NextResponse.json({ practice: `Practice ${subject}`, path });
}
export async function GET() { return NextResponse.json({ future: "F1 Practice" }); }
