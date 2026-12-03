import { NextResponse } from "next/server"
import { requireRole, SUPREME_ONLY } from "@/lib/role-guard";;
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
import { VALID_ROLES } from "@/lib/permissions";
function getToken(req: Request) {
  return req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
}
export async function POST(req: Request) {
  const token = getToken(req);
  if (!token) return NextResponse.json({ success: false, error: "Not logged in" }, { status: 401 });
  let decoded: any;
  try { decoded = jwt.verify(token, process.env.JWT_SECRET!); } catch { return NextResponse.json({ success: false, error: "Bad token" }, { status: 401 }); }
  const caller = await (prisma as any).user.findUnique({ where: { id: decoded.id } });
  if (!caller || caller.role !== "SUPREME_AUTHORITY") return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const userId = b.userId || b.id;
  const newRole = b.newRole || b.role;
  if (!userId || !newRole) return NextResponse.json({ success: false, error: "Missing userId/newRole" }, { status: 400 });
  if (!VALID_ROLES.includes(newRole)) return NextResponse.json({ success: false, error: "Invalid role" }, { status: 400 });
  if (userId === caller.id) return NextResponse.json({ success: false, error: "Cannot change own role" }, { status: 400 });
  if (newRole === "SUPREME_AUTHORITY") {
    const existing = await (prisma as any).user.findFirst({ where: { role: "SUPREME_AUTHORITY" } });
    if (existing && existing.id !== userId) return NextResponse.json({ success: false, error: "Only 1 SUPREME allowed" }, { status: 403 });
  }
  const target = await (prisma as any).user.findUnique({ where: { id: userId } });
  if (!target) return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
  const updated = await (prisma as any).user.update({ where: { id: userId }, data: { role: newRole } });
  return NextResponse.json({ success: true, data: { id: updated.id, email: updated.email, role: updated.role } });
}
