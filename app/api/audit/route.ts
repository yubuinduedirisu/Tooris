import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
import { isSecurity } from "@/lib/auth";
export async function GET() {
  const t = cookies().get("token")?.value;
  if (!t) return NextResponse.json({ ok: false, msg: "Login required" }, { status: 401 });
  let u: any; try { u = jwt.verify(t, process.env.JWT_SECRET!); } catch { return NextResponse.json({ ok: false, msg: "Invalid session" }, { status: 401 }); }
  if (!isSecurity(u.role)) return NextResponse.json({ ok: false, msg: "Need SUPREME or SECURITY" }, { status: 403 });
  const audits = await prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  const security = await prisma.securityEvent.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  return NextResponse.json({ ok: true, audits, security: security.map(s => ({ ...s, actorEmail: s.email, message: s.detail })) });
}
