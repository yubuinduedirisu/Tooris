import { NextResponse } from "next/server";
export async function GET(req: Request) {
  const url = new URL(req.url);
  const r = await fetch(`${url.origin}/api/ai/lesson`, { headers: { cookie: req.headers.get("cookie") || "" } }).catch(() => null);
  const data = r ? await r.json().catch(() => ({})) : {};
  return NextResponse.json({ success: true, lessons: data.lessons || data || [], source: "/api/ai/lesson" });
}
