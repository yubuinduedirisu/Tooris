import { NextResponse } from "next/server";
const store = (global as any).__carvams ??= new Map();
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ ok: false, error: "MISSING_ID" }, { status: 400 });
  const rec = store.get(id);
  if (!rec) return NextResponse.json({ ok: false, error: "NOT_FOUND" }, { status: 404 });
  return NextResponse.json({ ok: true, record: rec });
}
