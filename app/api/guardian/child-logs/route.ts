import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
export async function GET(req: Request) {
  const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
  if (!token) return NextResponse.json({ success: false, error: "Not logged in" }, { status: 401 });
  let decoded: any;
  try { decoded = jwt.verify(token, process.env.JWT_SECRET!); } catch { return NextResponse.json({ success: false, error: "Bad token" }, { status: 401 }); }
  const caller = await (prisma as any).user.findUnique({ where: { id: decoded.id } });
  if (!caller || caller.role !== "SUPREME_AUTHORITY") return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  const childId = new URL(req.url).searchParams.get("childId") || new URL(req.url).searchParams.get("userId");
  const audit = await (prisma as any).auditLog.findMany({ where: childId ? { OR: [{ actorId: childId }, { target: childId }] } : {}, orderBy: { createdAt: "desc" }, take: 100 });
  const enrollment = childId ? await (prisma as any).enrollmentLog.findMany({ where: { userId: childId }, orderBy: { createdAt: "desc" }, take: 100 }) : [];
  return NextResponse.json({ success: true, data: { audit, enrollment } });
}
export async function POST() {
  return NextResponse.json({ success: false, error: "Method not allowed" }, { status: 405 });
}
