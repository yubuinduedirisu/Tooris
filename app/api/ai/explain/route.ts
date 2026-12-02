// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { prompt, level } = await req.json();
  const r = `Explain ${prompt} for ${level}`;
  const log = await (prisma as any).aiInteraction.create({
    data: { userId: user.id, type: "EXPLANATION", prompt, response: r, level }
  });
  return NextResponse.json({ explanation: r, log });
}
export async function GET() {
  return NextResponse.json({ future: "Future AI Explain" });
}
