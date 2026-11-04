import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { task } = await req.json();
  return NextResponse.json({ coPilot: `Co-Pilot for ${task}: lesson+quiz+rubric` });
}
export async function GET() { return NextResponse.json({ future: "F1 Co-Pilot" }); }
