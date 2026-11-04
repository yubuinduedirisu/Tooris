import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function sacguardianGuard(req: NextRequest) {
  // Law 9 + Law 3 - Must be called IN EVERY API
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  if (!token || !token.email) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }), user: null };
  }

  // Institutional Isolation - Every user must have institutionId
  // TRUTH: User has NO direct institutionId. It lives in InstitutionMember via institutionLinks.
  const dbUser = await prisma.user.findUnique({
    where: { email: token.email as string },
    select: { id: true, email: true, role: true, institutionLinks: { select: { institutionId: true } } }
  });

  if (!dbUser) {
    return { error: NextResponse.json({ error: "User not found" }, { status: 401 }), user: null };
  }

  const institutionId = dbUser.institutionLinks[0]?.institutionId;

  if (!institutionId) {
    return { error: NextResponse.json({ error: "No institution - isolation violation" }, { status: 403 }), user: null };
  }

  // Law 6 - Founder check via independent table
  if (dbUser.role === 'FOUNDER' || dbUser.role === 'founder') {
    const founderCred = await prisma.founder_credentials.findFirst({
      where: { founderId: dbUser.id }
    });
    if (!founderCred) {
      return { error: NextResponse.json({ error: "Founder credential missing - Law 6" }, { status: 403 }), user: null };
    }
  }

  const user = { id: dbUser.id, email: dbUser.email, role: dbUser.role, institutionId };
  return { error: null, user };
}
