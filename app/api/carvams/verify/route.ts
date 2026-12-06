import { NextResponse } from "next/server";
const store = (global as any).__carvams ??= new Map();
export async function POST(req: Request) {
  const { id, admissionCode, registrationNumber } = await req.json().catch(() => ({}));
  const rec = store.get(id);
  if (!rec) return NextResponse.json({ ok: false, error: "NOT_FOUND" }, { status: 404 });
  if (!admissionCode || !registrationNumber) {
    return NextResponse.json({ ok: false, error: "INVALID_OR_MISSING_CODES", message: "Central Admission Code and Registration Number required. Institutional heads cannot override." }, { status: 400 });
  }
  rec.status = "VERIFIED"; rec.engine = true; rec.registrationLink = `/register?carvams=${id}`;
  return NextResponse.json({ ok: true, id, status: "VERIFIED", registrationLink: rec.registrationLink, next: "AGENT_C_ADMISSION" });
}
