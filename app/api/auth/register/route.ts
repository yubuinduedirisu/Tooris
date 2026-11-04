import { NextResponse } from "next/server";
import { findUser, saveUser, hash } from "@/lib/users";
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = body.email;
  const password = body.password;
  const role = body.role || "STUDENT";
  if (!email || !email.includes("@")) {
    return NextResponse.json({ success: false, error: "Enter valid email with @" }, { status: 400 });
  }
  if (!password || password.length < 6) {
    return NextResponse.json({ success: false, error: "Password min 6 chars" }, { status: 400 });
  }
  const exists = await findUser(email);
  if (exists) {
    return NextResponse.json({ success: false, error: "User already exists - go to Login" }, { status: 400 });
  }
  const id = "u-" + Date.now();
  const passwordHash = await hash(password);
  await saveUser({ id: id, email: email, passwordHash: passwordHash, role: role });
  const user = { id: id, email: email, role: role };
  return NextResponse.json({ success: true, data: { user } });
}
