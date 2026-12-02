import { NextResponse } from "next/server";
// PROD: Replace with Prisma lookup of pre-registration record by idType+idNumber+email+phone
// PROD: Never grant role from requestedRole - return verifiedRole from DB record
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (!body.fullName || !body.idNumber || !body.email) return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
  // Demo: accept any complete record, return requested role as verified (PROD: from DB)
  return NextResponse.json({ ok: true, verifiedRole: body.requestedRole || "Student", status: body.status || "New Account" });
}
