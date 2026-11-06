import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const code = String(body.code || "").trim();
  if (!code) return NextResponse.json({ success: false, error: "Code required" }, { status: 400 });

  const rec = await prisma.gatewayCode.findUnique({ where: { code } });
  if (!rec) return NextResponse.json({ success: false, error: "Invalid code" }, { status: 401 });
  if (rec.used) return NextResponse.json({ success: false, error: "Code already used" }, { status: 401 });
  if (rec.expiresAt < new Date()) return NextResponse.json({ success: false, error: "Code expired" }, { status: 401 });

  await prisma.gatewayCode.update({ where: { id: rec.id }, data: { used: true, usedAt: new Date() } });

  // Single-use pass, valid 30 min, tied to this code id
  const pass = jwt.sign({ gateway: true, codeId: rec.id }, process.env.JWT_SECRET!, { expiresIn: "30m" });

  const res = NextResponse.json({ success: true, data: { verified: true } });
  res.cookies.set("gateway_pass", pass, { httpOnly: true, path: "/", maxAge: 30 * 60, sameSite: "lax" });
  return res;
}

export async function GET() {
  return NextResponse.json({ success: false, error: "Use POST" }, { status: 405 });
}
