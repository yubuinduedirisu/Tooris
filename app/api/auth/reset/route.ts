import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
  const { token, password } = await req.json().catch(() => ({}));
  if (!token || !password || password.length < 8) return NextResponse.json({ error: "Invalid token or password too short" }, { status: 400 });
  const user = await (prisma as any).user.findFirst({ where: { resetToken: token } as any });
  if (!user || !(user as any).resetTokenExpiresAt || new Date() > (user as any).resetTokenExpiresAt) return NextResponse.json({ error: "Token invalid or expired" }, { status: 400 });
  const hashed = await bcrypt.hash(password, 10);
  await (prisma as any).user.update({ where: { id: user.id }, data: { password: hashed, resetToken: null, resetTokenExpiresAt: null } as any });
  return NextResponse.json({ success: true });
}
