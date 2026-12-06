import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ success: true, type: "tooris-health", status: "ok", uptime: process.uptime(), createdAt: new Date().toISOString(), checks: { api: "up", backup: "available", incident: "available" } });
}
