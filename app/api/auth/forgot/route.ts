import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { generateToken, rateLimit } from "@/lib/security";
const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
  const { email } = await req.json().catch(() => ({}));
  if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 });
  if (!rateLimit("forgot:" + email, 3)) return NextResponse.json({ error: "Too many requests, try later" }, { status: 429 });
  const user = await (prisma as any).user.findUnique({ where: { email } });
  if (user) {
    const token = generateToken();
    await (prisma as any).user.update({ where: { id: user.id }, data: { resetToken: token, resetTokenExpiresAt: new Date(Date.now() + 60*60*1000) } as any });
    console.log("RESET TOKEN for", email, token);
  }
  return NextResponse.json({ success: true, message: "If account exists, reset link sent" });
}
