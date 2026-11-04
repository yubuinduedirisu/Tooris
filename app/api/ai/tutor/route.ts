import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { prompt, courseId, subject } = await req.json();
  const response = `Tutor[${subject || "General"}]: ${prompt} -> Step by step explained.`;
  const log = await prisma.aiInteraction.create({ data: { userId: user.id, courseId, type: "TUTOR_CHAT", prompt, response, subject } });
  await prisma.auditLog.create({ data: { actorId: user.id, action: "AI_TUTOR", target: courseId } });
  return NextResponse.json({ response: log.response });
}
export async function GET() { return NextResponse.json({ future: "F1 Tutor", status: "ACTIVE" }); }
