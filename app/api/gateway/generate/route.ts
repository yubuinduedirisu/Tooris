import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

function getUser(req: Request) {
  const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
  if (!token) return null;
  try {
    return jwt.verify(token, process.env.JWT_SECRET!) as { id: string; email?: string; role?: string };
  } catch { return null; }
}

export async function POST(req: Request) {
  const u = getUser(req);
  if (!u) return NextResponse.json({ success: false, error: "Not logged in" }, { status: 401 });
  if (u.role !== "SUPREME_AUTHORITY" && u.role !== "SECURITY_AGENT")
    return NextResponse.json({ success: false, error: "Forbidden: admin only" }, { status: 403 });

  const body = await req.json().catch(() => ({}));
  const minutes = body.minutes === 10 || body.minutes === 20 ? body.minutes : 15;
  const code = crypto.randomInt(100000, 999999).toString();
  const expiresAt = new Date(Date.now() + minutes * 60 * 1000);

  const rec = await (prisma as any).gatewayCode.create({
    data: { code, expiresAt, createdById: u.id, used: false },
  });

  return NextResponse.json({ success: true, data: { code: rec.code, expiresAt: rec.expiresAt, minutes } });
}

export async function GET() {
  return NextResponse.json({ success: false, error: "Use POST" }, { status: 405 });
}
