import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyPassword, hashToken } from '@/lib/auth/password'
import { createAccessToken, createRefreshToken } from '@/lib/auth/jwt'

export async function POST(req: NextRequest) {
  try {
    const { email, password, slug } = await req.json()
    const institution = await prisma.institution.findUnique({ where: { slug } })
    if (!institution) return NextResponse.json({ error: 'Invalid credentials - no institution' }, { status: 401 })

    const user = await prisma.user.findFirst({
      where: { email: email.toLowerCase(), institutionId: institution.id }
    })
    if (!user) return NextResponse.json({ error: 'Invalid credentials - no user' }, { status: 401 })

    const ok = await verifyPassword(password, user.passwordHash)
    if (!ok) return NextResponse.json({ error: 'Invalid credentials - bad password' }, { status: 401 })

    const { token: accessToken, jti } = await createAccessToken({
      userId: user.id, institutionId: institution.id, authorityLevel: user.authorityLevel
    })
    const refreshToken = await createRefreshToken({ userId: user.id, institutionId: institution.id, jti })

    await prisma.session.create({
      data: {
        userId: user.id,
        jti,
        refreshTokenHash: await hashToken(refreshToken),
        accessTokenExpiresAt: new Date(Date.now() + 15 * 60 * 1000),
        refreshTokenExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      }
    })

    return NextResponse.json({ accessToken, refreshToken, institutionId: institution.id, userId: user.id, jti })
  } catch (e: any) {
    console.error('LOGIN_ERROR:', e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
