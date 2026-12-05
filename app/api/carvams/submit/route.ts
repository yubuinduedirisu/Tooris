import { NextResponse } from "next/server";
const store = (global as any).__carvams ??= new Map();
(global as any).__carvams = store;
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.fullName || !body?.email || !body?.phone || !body?.institution) {
    return NextResponse.json({ ok: false, error: "MISSING_FIELDS", highlight: ["fullName","email","phone","institution"] }, { status: 400 });
  }
  const id = `CARV-${Date.now()}`;
  const rec = { id, ...body, status: "SUBMITTED", agentA: true, agentB: false, engine: false, agentC: false, createdAt: new Date().toISOString() };
  store.set(id, rec);
  return NextResponse.json({ ok: true, id, status: "SUBMITTED", next: "AGENT_B_REVIEW" });
}
