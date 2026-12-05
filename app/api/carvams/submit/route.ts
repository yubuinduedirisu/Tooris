import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.fullName || !body?.email || !body?.phone || !body?.institution) {
    return NextResponse.json({ ok: false, error: "MISSING_FIELDS", highlight: ["fullName","email","phone","institution"] }, { status: 400 });
  }
  const id = `CARV-${Date.now()}`;
  try {
    const created = await prisma.carvams.create({
      data: { id, fullName: String(body.fullName), email: String(body.email), phone: String(body.phone), institution: String(body.institution), status: "SUBMITTED" } as any,
    });
    return NextResponse.json({ ok: true, id: created.id, status: "SUBMITTED", next: "AGENT_B_REVIEW", savedTo: "NEON_REAL_DB" });
  } catch (e: any) {
    const g = global as any;
    g.__carvams ??= new Map();
    g.__carvams.set(id, { id, ...body, status: "SUBMITTED", createdAt: new Date().toISOString() });
    return NextResponse.json({ ok: true, id, status: "SUBMITTED", next: "AGENT_B_REVIEW", savedTo: "MEMORY_FALLBACK", dbError: String(e?.message || e).slice(0,200) });
  }
}
