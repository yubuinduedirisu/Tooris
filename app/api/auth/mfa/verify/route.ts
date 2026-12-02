import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import { generateMfaCode, rateLimit } from "@/lib/security";
const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
  const { code } = await req.json().catch(() => ({}));
  const token = req.cookies.get("token")?.value;
  if (!token || !code) return NextResponse.json({ error: "Missing token/code" }, { status: 400 });
  const d: any = jwt.verify(token, process.env.JWT_SECRET!);
  if (!rateLimit("mfa:" + d.id, 5)) return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
  const user = await (prisma as any).user.findUnique({ where: { id: d.id } });
  if (!(user as any).mfaSecret) return NextResponse.json({ error: "MFA not set up" }, { status: 400 });
  const expected = generateMfaCode((user as any).mfaSecret);
  if (code !== expected) return NextResponse.json({ error: "Invalid MFA code" }, { status: 400 });
  await (prisma as any).user.update({ where: { id: d.id }, data: { mfaEnabled: true } as any });
  return NextResponse.json({ success: true, mfaEnabled: true });
}
