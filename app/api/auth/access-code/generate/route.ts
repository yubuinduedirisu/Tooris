import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import { generateAccessCode, rateLimit } from "@/lib/security";
const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get("token")?.value;
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const d: any = jwt.verify(token, process.env.JWT_SECRET!);
    if (d.role !== "SUPER_ADMIN" && d.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (!rateLimit("gen:" + d.id, 20)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    const { email } = await req.json().catch(() => ({}));
    const code = generateAccessCode();
    const rec = await (prisma as any).accessCode.create({ data: { code, status: "ACTIVE", expiresAt: new Date(Date.now() + 24*60*60*1000), createdById: d.id } as any });
    return NextResponse.json({ success: true, code: rec.code, expiresAt: rec.expiresAt });
  } catch (e) { return NextResponse.json({ error: "Server error" }, { status: 500 }); }
}
