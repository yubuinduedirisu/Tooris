import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { generateToken } from "@/lib/security";
const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
  const { email } = await req.json().catch(() => ({}));
  if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 });
  const user = await (prisma as any).user.findUnique({ where: { email } });
  if (!user) return NextResponse.json({ success: true, message: "If account exists, verification sent" });
  const token = generateToken();
  await (prisma as any).user.update({ where: { id: user.id }, data: { emailVerificationToken: token, emailVerificationExpiresAt: new Date(Date.now() + 24*60*60*1000) } as any });
  console.log("VERIFY TOKEN for", email, token);
  return NextResponse.json({ success: true });
}
export async function GET(req: NextRequest) {
  const token = new URL(req.url).searchParams.get("token");
  if (!token) return NextResponse.json({ error: "Token required" }, { status: 400 });
  const user = await (prisma as any).user.findFirst({ where: { emailVerificationToken: token } as any });
  if (!user || new Date() > (user as any).emailVerificationExpiresAt) return NextResponse.json({ error: "Token invalid or expired" }, { status: 400 });
  await (prisma as any).user.update({ where: { id: user.id }, data: { emailVerified: true, emailVerificationToken: null, emailVerificationExpiresAt: null } as any });
  return NextResponse.json({ success: true });
}
