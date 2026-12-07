import { NextResponse } from "next/server";
export async function POST(req: Request) {
  try {
    const { userId, courseId, score, total } = await req.json();
    if (score === undefined) return NextResponse.json({ error: "score required" }, { status: 400 });
    const percent = total ? Math.round((Number(score) / Number(total)) * 100) : 0;
    const passed = percent >= 50;
    return NextResponse.json({ success: true, userId, courseId, score, total, percent, passed, message: passed ? "Passed! 🎉" : "Try again" });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
