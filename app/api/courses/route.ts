import { NextResponse } from "next/server";
function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
function hasToken(req: Request) {
  const auth = req.headers.get("authorization") || "";
  const cookie = req.headers.get("cookie") || "";
  if (auth.startsWith("Bearer ") && auth.slice(7).length > 0) return true;
  if (cookie.includes("accessToken=") || cookie.includes("token=")) return true;
  return false;
}
export async function GET(req: Request) {
  if (!hasToken(req)) return unauthorized();
  return NextResponse.json({ status: "ACTIVE", path: "" });
}
export async function POST(req: Request) {
  if (!hasToken(req)) return unauthorized();
  const b = await req.json().catch(() => ({}));
  return NextResponse.json({ success: true, data: b });
}
