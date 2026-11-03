import { SignJWT, jwtVerify } from 'jose'
import { randomUUID } from 'crypto'

const ACCESS_SECRET = new TextEncoder().encode(process.env.JWT_ACCESS_SECRET || 'tooris-access-secret-change-me-32chars')
const REFRESH_SECRET = new TextEncoder().encode(process.env.JWT_REFRESH_SECRET || 'tooris-refresh-secret-change-me-32chars')

export async function createAccessToken(payload: { userId: string, institutionId: string, authorityLevel: string }) {
  const jti = randomUUID()
  const token = await new SignJWT({ ...payload, jti })
    .setProtectedHeader({ alg: 'HS256' })
    .setJti(jti)
    .setIssuedAt()
    .setExpirationTime('15m')
    .sign(ACCESS_SECRET)
  return { token, jti }
}

export async function createRefreshToken(payload: { userId: string, institutionId: string, jti: string }) {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setJti(payload.jti)
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(REFRESH_SECRET)
  return token
}

export const verifyAccess = (t: string) => jwtVerify(t, ACCESS_SECRET)
export const verifyRefresh = (t: string) => jwtVerify(t, REFRESH_SECRET)
