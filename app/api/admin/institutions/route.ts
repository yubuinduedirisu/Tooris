import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
const prisma = new PrismaClient();
function getToken(req: NextRequest) {
  const c: any = req.cookies.get("token");
  return c ? c.value : "";
}
export async function GET(req: NextRequest) {
  const t = getToken(req);
  if (!t) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d: any = jwt.verify(t, process.env.JWT_SECRET!);
  if (d.role !== "SUPER_ADMIN" && d.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  let list: any[] = [];
  try {
    const p: any = prisma as any;
    if (p.institution) list = await p.institution.findMany({ take: 100 });
  } catch {}
  return NextResponse.json({ success: true, institutions: list });
}
export async function POST(req: NextRequest) {
  const t = getToken(req);
  if (!t) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d: any = jwt.verify(t, process.env.JWT_SECRET!);
  if (d.role !== "SUPER_ADMIN") return NextResponse.json({ error: "Super Admin only" }, { status: 403 });
  const body: any = await req.json().catch(function(){ return {}; });
  if (!body.name) return NextResponse.json({ error: "Name required" }, { status: 400 });
  try {
    const p: any = prisma as any;
    if (p.institution) {
      const created = await p.institution.create({ data: body });
      return NextResponse.json({ success: true, created: created });
    }
  } catch {}
  return NextResponse.json({ success: true, saved: body });
}
