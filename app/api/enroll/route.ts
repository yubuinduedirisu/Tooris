import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
export async function POST(req: Request) {
  const t = cookies().get("token")?.value;
  if (!t) return NextResponse.json({ error: "Login required" }, { status: 401 });
  let u: any; try { u = jwt.verify(t, process.env.JWT_SECRET!); } catch { return NextResponse.json({ error: "Invalid session" }, { status: 401 }); }
  const b = await req.json().catch(() => ({}));
  const courseId = String(b.courseId || "");
  if (!courseId) return NextResponse.json({ error: "courseId required" }, { status: 400 });
  const course = await (prisma as any).course.findUnique({ where: { id: courseId } });
  if (!course) return NextResponse.json({ error: "Course not found" }, { status: 404 });
  const e = await (prisma as any).enrollment.upsert({ where: { userId_courseId: { userId: u.id, courseId } }, update: {}, create: { userId: u.id, courseId } });
  await (prisma as any).enrollmentLog.create({ data: { userId: u.id, courseId, action: "ENROLL", ip: req.headers.get("x-forwarded-for") || "unknown", userAgent: req.headers.get("user-agent") || undefined, roleAtTime: u.role } });
  return NextResponse.json({ message: "Enrolled", enrollmentId: e.id });
}
