import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyRefresh, createAccessToken, createRefreshToken } from '@/lib/auth/jwt'
import { hashToken } from '@/lib/auth/password'

export async function POST(req: NextRequest) {
  const { refreshToken } = await req.json()
  try {
    const { payload } = await verifyRefresh(refreshToken)
    const jti = payload.jti as string
    const session = await prisma.session.findFirst({ where: { jti } })
    if (!session) return NextResponse.json({ error: 'Revoked' }, { status: 401 })

    const { token: accessToken, jti: newJti } = await createAccessToken({
      userId: payload.userId as string,
      institutionId: payload.institutionId as string,
      authorityLevel: (payload as any).authorityLevel || 'MEMBER'
    })
    const newRefresh = await createRefreshToken({ userId: payload.userId as string, institutionId: payload.institutionId as string, jti: newJti })

    await prisma.session.delete({ where: { id: session.id } })
    await prisma.session.create({
      data: {
        userId: session.userId,
        jti: newJti,
        refreshTokenHash: await hashToken(newRefresh),
        accessTokenExpiresAt: new Date(Date.now() + 15 * 60 * 1000),
        refreshTokenExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      }
    })

    return NextResponse.json({ accessToken, refreshToken: newRefresh })
  } catch (e: any) {
    return NextResponse.json({ error: 'Invalid refresh: ' + e.message }, { status: 401 })
  }
}
