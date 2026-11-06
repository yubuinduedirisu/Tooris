import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
export async function GET(req: Request) {
  const pass = req.headers.get("cookie")?.split("gateway_pass=")[1]?.split(";")[0];
  if (!pass) return NextResponse.json({ success: false, verified: false }, { status: 401 });
  try { jwt.verify(pass, process.env.JWT_SECRET!); return NextResponse.json({ success: true, verified: true }); }
  catch { return NextResponse.json({ success: false, verified: false }, { status: 401 }); }
}
