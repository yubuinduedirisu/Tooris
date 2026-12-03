import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { gatewayToken, faceForRole } from "@/lib/sacguadriss";
import { SESSION } from "@/lib/tooris-session";
const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
  const { email, code } = await req.json().catch(() => ({}));
  if (!email || !code) return NextResponse.json({ error: "Email and gateway code required" }, { status: 400 });
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return NextResponse.json({ error: "Invalid gateway credentials" }, { status: 401 });
  // SINGLE-USE GATEWAY CODE CHECK - MUST BE UNUSED, UNREVOKED, UNEXPIRED
  const rec = await prisma.gatewayCode.findFirst({ where: { code, used: false, revoked: false } });
  if (!rec) return NextResponse.json({ error: "Invalid or already-used gateway code" }, { status: 401 });
  if (rec.expiresAt < new Date()) return NextResponse.json({ error: "Gateway code expired" }, { status: 401 });
  // MARK USED IMMEDIATELY - SECOND USE MUST FAIL
  await prisma.gatewayCode.update({ where: { id: rec.id }, data: { used: true } });
  const face = faceForRole(user.role);
  const token = gatewayToken(user.id, face);
  const res = NextResponse.json({ success: true, face });
  res.cookies.set("gateway", token, { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: SESSION.GATEWAY_CODE });
  return res;
}
