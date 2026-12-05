import { NextResponse } from "next/server";
const decisions: any[] = [];
export async function GET() {
  return NextResponse.json({ success: true, type: "tooris-governance", count: decisions.length, data: decisions });
}
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (!body.decision || !body.approver) {
    return NextResponse.json({ success: false, message: "decision and approver required - human oversight" }, { status: 400 });
  }
  const item = { id: Date.now().toString(), createdAt: new Date().toISOString(), decision: body.decision, approver: body.approver, action: body.action || "", reason: body.reason || "", status: "approved-by-human" };
  decisions.push(item);
  return NextResponse.json({ success: true, data: item });
}
