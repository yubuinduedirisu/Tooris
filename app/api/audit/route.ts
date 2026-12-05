import { NextResponse } from "next/server";
const serverAudit: any[] = [];
export async function GET() {
  return NextResponse.json({ success: true, type: "tooris-audit-server", count: serverAudit.length, data: serverAudit });
}
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const item = { id: Date.now().toString(), createdAt: new Date().toISOString(), action: body.action || "log", actor: body.actor || "system", detail: body.detail || "" };
  serverAudit.push(item);
  return NextResponse.json({ success: true, data: item });
}
