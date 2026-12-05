import { NextResponse } from "next/server";
const incidents: any[] = [];
export async function GET() {
  return NextResponse.json({ success: true, type: "tooris-incident", count: incidents.length, data: incidents });
}
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const item = { id: Date.now().toString(), createdAt: new Date().toISOString(), severity: body.severity || "medium", title: body.title || "incident", detail: body.detail || "", status: "open" };
  incidents.push(item);
  return NextResponse.json({ success: true, data: item });
}
