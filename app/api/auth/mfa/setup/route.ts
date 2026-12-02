import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import crypto from "crypto";
const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d: any = jwt.verify(token, process.env.JWT_SECRET!);
  const secret = crypto.randomBytes(20).toString("hex");
  await (prisma as any).user.update({ where: { id: d.id }, data: { mfaSecret: secret, mfaEnabled: false } as any });
  return NextResponse.json({ success: true, secret, message: "Save secret, then verify a code to enable MFA" });
}
