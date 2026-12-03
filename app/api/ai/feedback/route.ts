import { NextResponse, NextRequest } from "next/server";
import { callAI } from "@/lib/ai";

export async function POST(req: NextRequest) {
  const { submission, subject } = await req.json().catch(() => ({}) as any);
  if (!submission) return NextResponse.json({ error: "Submission required" }, { status: 400 });
  const r = await callAI("You are Tooris AI Tutor. Give helpful, safe, accurate feedback for a " + (subject || "General") + " student submission. Be specific: what is good, what to fix, and next step. Submission: " + String(submission).slice(0, 2000));
  return NextResponse.json({ success: true, feedback: r });
}
