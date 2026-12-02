import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
function getUser(req: Request) {
  const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
  if (!token) return null;
  try { return jwt.verify(token, process.env.JWT_SECRET!) as { role?: string }; } catch { return null; }
}
export async function GET(req: Request) {
  const u = getUser(req);
  if (!u) return NextResponse.json({ success: false, error: "Not logged in" }, { status: 401 });
  if (u.role !== "SUPREME_AUTHORITY" && u.role !== "SECURITY_AGENT") return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  const rows = await (prisma as any).gatewayCode.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  return NextResponse.json({ success: true, data: rows });
}
