import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const b = await req.json();
  const log = await (prisma as any).aiInteraction.create({ data: { userId: user.id, type: "FEEDBACK", prompt: b.submission || "test", response: "Great work! 80% - fix details" } });
  return NextResponse.json({ feedback: log.response });
}
export async function GET() { return NextResponse.json({ future: "F1 Feedback" }); }
