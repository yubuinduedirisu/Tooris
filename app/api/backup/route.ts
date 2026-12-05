import { NextResponse } from "next/server";
export async function GET() {
  const now = new Date().toISOString();
  return NextResponse.json({
    success: true,
    type: "tooris-backup",
    createdAt: now,
    version: "group4-fix1",
    note: "Backup snapshot - export shape, no destructive action",
    data: { audit: [], export: [], sacguadriss: [], timestamp: now }
  });
}
export async function POST() {
  return NextResponse.json({ success: true, message: "Backup trigger accepted", createdAt: new Date().toISOString() });
}
