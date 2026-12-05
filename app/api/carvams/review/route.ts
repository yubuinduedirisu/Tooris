import { NextResponse } from "next/server";
const store = (global as any).__carvams ??= new Map();
export async function POST(req: Request) {
  const { id, decision, note } = await req.json().catch(() => ({}));
  const rec = store.get(id);
  if (!rec) return NextResponse.json({ ok: false, error: "NOT_FOUND" }, { status: 404 });
  if (decision === "CORRECT") {
    rec.status = "UNDER_REVIEW"; rec.agentB = true;
    return NextResponse.json({ ok: true, id, status: "UNDER_REVIEW", next: "CODE_ENGINE" });
  }
  rec.status = "CORRECTION_NEEDED"; rec.correctionNote = note || "Correct and resubmit";
  return NextResponse.json({ ok: true, id, status: "CORRECTION_NEEDED", next: "AGENT_A_CORRECTION" });
}
