import { NextRequest, NextResponse } from 'next/server';
import { verifyAccessToken, getTokenFromHeader } from '@/lib/auth/verify';
import { prisma } from '@/lib/prisma';
export async function GET(req: NextRequest) {
  try {
    const token = getTokenFromHeader(req as any);
    if (!token) return NextResponse.json({ error: 'No token' }, { status: 401 });
    const payload = await verifyAccessToken(token);
    const members = await prisma.user.findMany({
      where: { institutionId: payload.institutionId },
      select: { id: true, email: true, authorityLevel: true, createdAt: true },
      orderBy: { createdAt: 'asc' }
    });
    return NextResponse.json({ institutionId: payload.institutionId, count: members.length, members });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 401 });
  }
}
