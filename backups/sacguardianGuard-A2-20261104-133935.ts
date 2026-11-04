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
  const user = await prisma.users.findUnique({
    where: { email: token.email as string },
    select: { id: true, email: true, institutionId: true, role: true }
  });

  if (!user) {
    return { error: NextResponse.json({ error: "User not found" }, { status: 401 }), user: null };
  }

  if (!user.institutionId) {
    return { error: NextResponse.json({ error: "No institution - isolation violation" }, { status: 403 }), user: null };
  }

  // Law 6 - Founder check via independent table
  if (user.role === 'FOUNDER' || user.role === 'founder') {
    const founderCred = await prisma.founder_credentials.findFirst({
      where: { founderId: user.id }
    });
    if (!founderCred) {
      return { error: NextResponse.json({ error: "Founder credential missing - Law 6" }, { status: 403 }), user: null };
    }
  }

  return { error: null, user };
}
