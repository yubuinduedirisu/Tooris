import { prisma } from '@/lib/prisma'

export type Role = 'SUPER_ADMIN' | 'INSTITUTION_ADMIN' | 'TEACHER' | 'STUDENT' | 'PARENT'

export async function hasRole(userId: string, institutionId: string, roles: Role[]): Promise<boolean> {
  const membership = await prisma.membership.findUnique({
    where: { userId_institutionId: { userId, institutionId } }
  })
  if (!membership) return false
  if (membership.status !== 'ACTIVE') return false
  return roles.includes(membership.role as Role)
}

export async function enforceInstitutionIsolation(userId: string, institutionId: string) {
  const membership = await prisma.membership.findFirst({
    where: { userId, institutionId, status: 'ACTIVE' }
  })
  if (!membership) {
    throw new Error('Access denied: Not a member of this institution')
  }
  return membership
}

export function isSuperAdmin(role: string): boolean {
  return role === 'SUPER_ADMIN'
}
