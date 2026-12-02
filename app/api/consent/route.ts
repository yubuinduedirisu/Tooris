import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
export async function POST(req: Request) {
  const t = cookies().get("token")?.value;
  if (!t) return NextResponse.json({ ok: false, msg: "Login required" }, { status: 401 });
  let u: any; try { u = jwt.verify(t, process.env.JWT_SECRET!); } catch { return NextResponse.json({ ok: false, msg: "Invalid session" }, { status: 401 }); }
  const b = await req.json().catch(() => ({}));
  const age = Number(b.age);
  const guardianEmail = String(b.guardianEmail || "").trim();
  if (!age || age < 0 || age > 120) return NextResponse.json({ ok: false, msg: "Invalid age" }, { status: 400 });
  if (b.consent !== true) return NextResponse.json({ ok: false, msg: "Consent required" }, { status: 400 });
  if (age < 18 && !guardianEmail.includes("@")) return NextResponse.json({ ok: false, msg: "Guardian email required under 18" }, { status: 400 });
  const isChild = age < 18;
  await (prisma as any).user.update({ where: { id: u.id }, data: { age, isChild, consentGiven: true, guardianEmail: isChild ? guardianEmail : null, dataProtected: true } });
  await (prisma as any).consentLog.create({ data: { userId: u.id, type: "privacy", given: true } });
  await (prisma as any).auditLog.create({ data: { actorId: u.id, actorEmail: u.email, action: "CONSENT_GIVEN", target: u.id, detail: JSON.stringify({ age, isChild }), ip: req.headers.get("x-forwarded-for") || "unknown" } });
  return NextResponse.json({ ok: true, msg: "Consent saved" });
}
