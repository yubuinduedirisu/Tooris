import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
function getUser(req: Request) {
  const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
  if (!token) return null;
  try { return jwt.verify(token, process.env.JWT_SECRET!) as { role?: string }; } catch { return null; }
}
export async function POST(req: Request) {
  const u = getUser(req);
  if (!u) return NextResponse.json({ success: false, error: "Not logged in" }, { status: 401 });
  if (u.role !== "SUPREME_AUTHORITY" && u.role !== "SECURITY_AGENT") return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  const b = await req.json().catch(() => ({}));
  const id = String(b.id || ""); const code = String(b.code || "");
  if (!id && !code) return NextResponse.json({ success: false, error: "id or code required" }, { status: 400 });
  const rec = await (prisma as any).gatewayCode.updateMany({ where: id ? { id } : { code }, data: { used: true, usedAt: new Date() } });
  return NextResponse.json({ success: true, data: { revoked: rec.count } });
}
