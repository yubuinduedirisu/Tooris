import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
export async function POST(req: Request) {
  try {
    const body = await req.json();
    let teacherId: string | null = body.teacherId || null;
    try {
      const token = (await cookies()).get("token")?.value;
      if (token) { const d: any = jwt.verify(token, process.env.JWT_SECRET || "tooris-secret"); teacherId = d.id || d.userId || teacherId; }
    } catch {}
    const course = await prisma.course.create({ data: { title: body.title, description: body.description || "", price: Number(body.price) || 0, level: body.level || "BEGINNER", category: body.category || "General", isChildSafe: body.isChildSafe !== false, teacherId } });
    return NextResponse.json({ success: true, course });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
