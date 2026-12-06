import { NextResponse } from "next/server";
const store = (global as any).__carvams ??= new Map();
export async function POST(req: Request) {
  const { id, resumptionDate, assignedDuty } = await req.json().catch(() => ({}));
  const rec = store.get(id);
  if (!rec || rec.status !== "VERIFIED") return NextResponse.json({ ok: false, error: "NOT_VERIFIED_YET" }, { status: 400 });
  rec.status = "ADMITTED"; rec.agentC = true; rec.resumptionDate = resumptionDate || null; rec.assignedDuty = assignedDuty || null;
  return NextResponse.json({ ok: true, id, status: "ADMITTED", resumptionDate: rec.resumptionDate, assignedDuty: rec.assignedDuty });
}
