import { NextRequest, NextResponse } from 'next/server';
import { verifyAccessToken, getTokenFromHeader } from '@/lib/auth/verify';
import { prisma } from '@/lib/prisma';
export async function GET(req: NextRequest) {
  try {
    const token = getTokenFromHeader(req as any);
    if (!token) return NextResponse.json({ error: 'No token' }, { status: 401 });
    const payload = await verifyAccessToken(token);
    const user = await prisma.user.findFirst({
      where: { id: payload.userId, institutionId: payload.institutionId },
      select: { 
        id: true, 
        email: true, 
        authorityLevel: true, 
        institutionId: true, 
        createdAt: true, 
        institution: { select: { name: true, slug: true } } 
      }
    });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
    return NextResponse.json({ user, session: { jti: payload.jti, institutionId: payload.institutionId } });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 401 });
  }
}
