import { NextResponse } from "next/server"
import { requireRole, SUPREME_ONLY } from "@/lib/role-guard";;
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
export async function POST(req: Request) {
  const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
  if (!token) return NextResponse.json({ success: false, error: "Not logged in" }, { status: 401 });
  let decoded: any;
  try { decoded = jwt.verify(token, process.env.JWT_SECRET!); } catch { return NextResponse.json({ success: false, error: "Bad token" }, { status: 401 }); }
  const caller = await (prisma as any).user.findUnique({ where: { id: decoded.id } });
  if (!caller || caller.role !== "SUPREME_AUTHORITY") return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const id = b.id || b.userId;
  if (!id) return NextResponse.json({ success: false, error: "Missing id" }, { status: 400 });
  if (id === caller.id) return NextResponse.json({ success: false, error: "Cannot revoke self" }, { status: 400 });
  const target = await (prisma as any).user.findUnique({ where: { id } });
  if (!target) return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
  if (target.role === "SUPREME_AUTHORITY") return NextResponse.json({ success: false, error: "Cannot revoke SUPREME" }, { status: 403 });
  await (prisma as any).user.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
