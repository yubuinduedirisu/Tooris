import { NextResponse } from "next/server";
import { getSessionUserFromDB } from "@/lib/permissions";
export async function GET() {
  const user = await getSessionUserFromDB();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ success: true, data: { id: user.id, email: user.email, role: user.role } });
}
