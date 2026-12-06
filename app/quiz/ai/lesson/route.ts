import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ ok: true, service: "quiz-ai-lesson", message: "Tooris AI lesson quiz" });
}
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (!body?.lessonId) return NextResponse.json({ ok: false, message: "lessonId required" }, { status: 400 });
  return NextResponse.json({ ok: true, quiz: [] });
}
