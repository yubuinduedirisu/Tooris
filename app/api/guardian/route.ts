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
  return NextResponse.json({ success: true, data: { user: { id: caller.id, email: caller.email, role: caller.role }, endpoints: ["GET /api/guardian/users", "POST /api/guardian/update-role", "POST /api/guardian/revoke", "GET /api/guardian/child-logs?childId="] } });
}
