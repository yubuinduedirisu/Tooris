import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export const ROLES = ["SUPER_ADMIN","ADMIN","INSTITUTION_ADMIN","TEACHER","STUDENT","PARENT","STAFF"] as const;
export function requireAuth(req: NextRequest) { const t = req.cookies.get("token")?.value || req.headers.get("authorization")?.replace("Bearer ",""); if (!t) return null; try { return jwt.verify(t, process.env.JWT_SECRET!) as any; } catch { return null; } }
export function requireRole(user: any, allowed: string[]) { if (!user || !allowed.includes(user.role)) return false; return true; }
export async function checkInstitutionAccess(user: any, institutionId: string) { if (!institutionId) return false; if (user.role === "SUPER_ADMIN") return true; const m = await prisma.institutionMember.findFirst({ where: { userId: user.id, institutionId } as any }).catch(() => null); if (m) return true; const u = await prisma.user.findUnique({ where: { id: user.id } }).catch(() => null); if ((u as any)?.institutionId === institutionId) return true; return false; }
export function sessionExpired(user: any) { if (!user?.exp) return true; return Date.now() > user.exp * 1000; }
