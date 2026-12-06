import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ success: true, agents: ["ai-lesson", "grading", "exam", "quiz"], map: { "ai-lesson": "/api/ai/lesson", grading: "/api/grading", exam: "/api/exams", quiz: "/app/quiz" } });
}
