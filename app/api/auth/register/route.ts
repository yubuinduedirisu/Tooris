import { NextRequest, NextResponse } from "next/server";
import { findUser, saveUser, hash } from "@/lib/users";

export async function POST(req: NextRequest) {
  try {
    const { email, password, role } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ success: false, error: "Email and password required" }, { status: 400 });
    }
    const existing = await findUser(email);
    if (existing) {
      return NextResponse.json({ success: false, error: "User already exists" }, { status: 409 });
    }
    const passwordHash = await hash(password);
    const user = await saveUser(email, passwordHash, role || "STUDENT");
    return NextResponse.json({ success: true, data: { user: { id: user.id, email: user.email, role: user.role } } });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}
