import { jwtVerify } from 'jose';
type GuardResult = 
  | { ok: true; user: { id: string; email: string; institutionId: string; authorityLevel: string } }
  | { ok: false; status: 401 | 403; error: string };
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || process.env.AUTH_SECRET || 'dev-secret-change-in-production-min-32-chars'
);
export async function sacguardianGuard(
  req: Request,
  options: { requireInstitution?: boolean; requireAuthority?: string[] } = {}
): Promise<GuardResult> {
  const authHeader = req.headers.get('authorization');
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) {
    return { ok: false, status: 401, error: 'Unauthorized: No access token provided' };
  }
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET, {
      issuer: 'tooris',
      audience: 'tooris-app',
    });
    if (!payload.sub || !payload.jti) {
      return { ok: false, status: 401, error: 'Unauthorized: Invalid token structure' };
    }
    const user = {
      id: payload.sub as string,
      email: (payload.email as string) || '',
      institutionId: (payload.institutionId as string) || '',
      authorityLevel: (payload.authorityLevel as string) || 'MEMBER',
    };
    if (options.requireInstitution) {
      if (!user.institutionId) {
        return { ok: false, status: 403, error: 'Forbidden: No institution affiliation' };
      }
      const url = new URL(req.url);
      const requestedInstitution = url.searchParams.get('institutionId');
      if (requestedInstitution && requestedInstitution !== user.institutionId) {
        return { ok: false, status: 403, error: 'Forbidden: Cross-institution access denied' };
      }
    }
    if (options.requireAuthority && options.requireAuthority.length > 0) {
      if (!options.requireAuthority.includes(user.authorityLevel)) {
        return { ok: false, status: 403, error: `Forbidden: Requires ${options.requireAuthority.join(',')}` };
      }
    }
    return { ok: true, user };
  } catch (err: any) {
    if (err.code === 'ERR_JWT_EXPIRED') {
      return { ok: false, status: 401, error: 'Unauthorized: Access token expired, use refresh token' };
    }
    return { ok: false, status: 401, error: 'Unauthorized: Invalid access token' };
  }
}
