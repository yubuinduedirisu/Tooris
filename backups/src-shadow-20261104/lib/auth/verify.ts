import jwt from 'jsonwebtoken';
import { prisma } from '@/lib/prisma';

const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET!;

export interface AuthPayload {
  userId: string;
  institutionId: string;
  jti: string;
  authorityLevel?: number;
  email?: string;
  role?: string;
}

export async function verifyAccessToken(token: string) {
  try {
    const decoded = jwt.verify(token, JWT_ACCESS_SECRET) as AuthPayload;
    console.log("[VERIFY] decoded jti:", decoded.jti);
    
    const session = await prisma.session.findFirst({
      where: { jti: decoded.jti }
    });
    
    console.log("[VERIFY] session found:", !!session);
    if (!session) throw new Error(`Session not found jti=${decoded.jti}`);
    
    if (session.accessTokenExpiresAt < new Date()) {
      throw new Error('Access token expired');
    }
    
    return { ...decoded, valid: true };
  } catch (e: any) {
    console.log("[VERIFY] ERROR:", e.message);
    throw e;
  }
}

export function getTokenFromHeader(req: Request): string | null {
  const auth = req.headers.get('authorization');
  if (!auth) return null;
  if (!auth.startsWith('Bearer ')) return null;
  return auth.substring(7);
}
