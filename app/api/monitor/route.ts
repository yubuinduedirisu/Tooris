import { NextResponse } from "next/server";
export async function GET() {
  const now = new Date().toISOString();
  const checks = { api: "up", audit: "available", sacguadriss: "available", timestamp: now };
  return NextResponse.json({ success: true, type: "tooris-monitor", status: "ACTIVE", createdAt: now, checks });
}
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  return NextResponse.json({ success: true, type: "tooris-monitor", received: body, createdAt: new Date().toISOString() });
}
