import { NextRequest, NextResponse } from "next/server";
import { callAI, personalizedPlan } from "@/lib/ai";

export async function POST(req: NextRequest) {
  const { scores, interests } = await req.json().catch(() => ({} as any));
  const arr = Array.isArray(scores) ? scores : [];
  const plan = personalizedPlan(arr);
  try {
    const r: any = await callAI("You are TOORIS study coach. Scores: " + JSON.stringify(arr).slice(0, 1000) + ". Interests: " + JSON.stringify(interests || []).slice(0, 500) + ". Return 4 short, specific study recommendations as a JSON array of strings only.");
    let recs: string[] = [];
    const txt = typeof r === "string" ? r : (r?.text || "");
    try { const p = JSON.parse(txt); if (Array.isArray(p)) recs = p.filter((x: any) => typeof x === "string"); } catch {}
    if (!recs.length && txt) recs = txt.split("\n").map((s: string) => s.replace(/^[-*\d.\s]+/, "").trim()).filter(Boolean).slice(0, 4);
    if (recs.length) return NextResponse.json({ success: true, plan, interests: interests || [], recommendations: recs });
  } catch {}
  return NextResponse.json({ success: true, plan, interests: interests || [], recommendations: ["Revise weakest topic first", "Do 1 quiz daily", "Ask AI Tutor for step-by-step", "Review with teacher"] });
}
