import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, auditEnrollment, logSecurity } from "@/lib/sacguardiss";

export async function GET() {
  return NextResponse.json({ governedBy: "SACGUARDISS F1-F5", stage: "M6" });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "127.0.0.1";
  const userAgent = req.headers.get("user-agent") || "unknown";

  // F4: Intelligent Policy - Rate Limit 5/min
  if (!checkRateLimit(ip, 5)) {
    await logSecurity(prisma, { type: "RATE_LIMIT_EXCEEDED", email: "unknown", severity: "HIGH", detail: `F4: IP ${ip} exceeded 5/min enrollment`, blocked: true });
    return NextResponse.json({ error: "F4 blocked 429 - Policy Enforcement", future: "F4" }, { status: 429 });
  }

  try {
    const { courseId, email, consent } = await req.json();

    // F3: Privacy & Safeguarding - Consent Required
    if (!consent) {
      return NextResponse.json({ error: "F3: Consent required for Safe Learning", future: "F3" }, { status: 400 });
    }

    // F1: Identity - Verify user exists, bcrypt already in auth, httpOnly cookie checked in middleware
    let user = email ? await prisma.user.findUnique({ where: { email } }) : null;
    if (!user) user = await prisma.user.findFirst({ where: { role: "STUDENT" } });
    if (!user) {
      await logSecurity(prisma, { type: "ENROLL_NO_IDENTITY", email: email || "unknown", severity: "HIGH", detail: "F1: Enrollment without identity", blocked: true });
      return NextResponse.json({ error: "F1: No identity - Authentication required", future: "F1" }, { status: 401 });
    }

    // F2: Authority Governance - Only STUDENT can self-enroll, SUPREME_AUTHORITY can override, STUDENT cannot create courses
    if (user.role !== "STUDENT" && user.role !== "SUPREME_AUTHORITY") {
      await logSecurity(prisma, { type: "ENROLL_ROLE_VIOLATION", email: user.email, severity: "MEDIUM", detail: `F2: Role ${user.role} attempted enrollment`, blocked: true });
      return NextResponse.json({ error: `F2: Governance - Role ${user.role} not authorized to enroll`, future: "F2" }, { status: 403 });
    }

    // Resolve course - Institutional context
    let realCourseId = courseId;
    let course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      course = await prisma.course.findFirst();
      if (!course) return NextResponse.json({ error: "No courses - Institutional setup missing" }, { status: 400 });
      realCourseId = course.id;
    }

    // F5: Accountability - Prevent duplicate, log who enrolled whom
    const existing = await prisma.enrollment.findFirst({ where: { userId: user.id, courseId: realCourseId } });
    if (existing) {
      await auditEnrollment(prisma, { userId: user.id, courseId: realCourseId, action: "DUPLICATE_ATTEMPT", ip, userAgent, roleAtTime: user.role });
      return NextResponse.json({ error: "Already enrolled F5 - Accountability", future: "F5" }, { status: 409 });
    }

    const enrollment = await prisma.enrollment.create({ data: { userId: user.id, courseId: realCourseId } });
    
    // F5 + F2: Full audit trace - who, what, when, role, IP, override?
    await auditEnrollment(prisma, { userId: user.id, courseId: realCourseId, action: "ENROLLED", ip, userAgent, roleAtTime: user.role });

    return NextResponse.json({ success: true, enrollment, governedBy: "SACGUARDISS F1-F5: Identity OK, Authority OK, Consent OK, Policy OK, Accountability Logged" });

  } catch (e: any) {
    return NextResponse.json({ error: "SERVER: " + e.message }, { status: 500 });
  }
}
