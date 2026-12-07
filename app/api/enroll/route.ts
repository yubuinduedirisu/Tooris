import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
export async function POST(req: Request) {
  try {
    const { courseId } = await req.json();
    if (!courseId) return NextResponse.json({ error: "courseId required" }, { status: 400 });
    let userId: string | null = null;
    try { const token = (await cookies()).get("token")?.value; if (token) { const d: any = jwt.verify(token, process.env.JWT_SECRET || "tooris-secret"); userId = d.id || d.userId; } } catch {}
    if (!userId) return NextResponse.json({ error: "Login required" }, { status: 401 });
    const existing = await prisma.enrollment.findFirst({ where: { userId, courseId } });
    if (existing) return NextResponse.json({ success: true, message: "Already enrolled", enrollment: existing });
    const enrollment = await prisma.enrollment.create({ data: { userId, courseId } });
    return NextResponse.json({ success: true, enrollment });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
