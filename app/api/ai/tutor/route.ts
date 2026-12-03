import { NextRequest, NextResponse } from "next/server";
import { callAI } from "@/lib/ai";

export async function POST(req: NextRequest) {
  const body: any = await req.json().catch(function(){ return {}; });
  if (!body.question) return NextResponse.json({ error: "Question required" }, { status: 400 });
  const r: any = await callAI("You are TOORIS AI Tutor. Answer clearly for a student. Subject: " + (body.subject || "General") + ". Question: " + String(body.question).slice(0, 2000) + ". Give steps, one example, and a follow-up check question.");
  const text = typeof r === "string" ? r : (r?.text || JSON.stringify(r));
  return NextResponse.json({ success: true, tutor: { text, subject: body.subject || "General" } });
}
