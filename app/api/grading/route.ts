import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ ok: true, service: "grading", message: "Tooris grading - stub, human review required" });
}
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (!body?.submissionId) return NextResponse.json({ ok: false, message: "submissionId required" }, { status: 400 });
  return NextResponse.json({ ok: true, graded: false, message: "Queued for human review" });
}
